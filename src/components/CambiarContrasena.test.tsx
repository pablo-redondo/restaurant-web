import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CambiarContrasena from './CambiarContrasena';
import { authApi, ApiRequestError } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

jest.mock('@/lib/api', () => ({ ...jest.requireActual('@/lib/api'), authApi: { changePassword: jest.fn() } }));
jest.mock('@/context/AuthContext', () => ({ useAuth: jest.fn() }));

const cambiar = authApi.changePassword as jest.Mock;
const conUsuario = (extra = {}) =>
  (useAuth as jest.Mock).mockReturnValue({ user: { id: 1, name: 'Jefe', email: 'jefe@test.com', role: 'admin', ...extra } });

async function rellenar(repetida = 'una-clave-bien-larga') {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText('Contraseña actual'), 'la-de-antes');
  await user.type(screen.getByLabelText('Contraseña nueva'), 'una-clave-bien-larga');
  await user.type(screen.getByLabelText('Repite la contraseña nueva'), repetida);
  await user.click(screen.getByRole('button', { name: 'Cambiar contraseña' }));
}

describe('Cambiar contraseña', () => {
  beforeEach(() => { cambiar.mockReset(); conUsuario(); });

  it('envía la actual y la nueva, avisa y vacía los campos', async () => {
    cambiar.mockResolvedValue({ message: 'ok' });
    render(<CambiarContrasena />);
    await rellenar();
    expect(cambiar).toHaveBeenCalledWith('la-de-antes', 'una-clave-bien-larga');
    expect(await screen.findByRole('status')).toHaveTextContent('Contraseña cambiada');
    expect(screen.getByLabelText('Contraseña nueva')).toHaveValue('');
  });

  it('no llama a la API si las nuevas no coinciden', async () => {
    render(<CambiarContrasena />);
    await rellenar('otra-cosa-distinta');
    expect(screen.getByRole('alert')).toHaveTextContent('no coinciden');
    expect(cambiar).not.toHaveBeenCalled();
  });

  it('muestra el motivo si la API la rechaza', async () => {
    cambiar.mockRejectedValue(new ApiRequestError('http', 'La contraseña actual no es correcta', { status: 400 }));
    render(<CambiarContrasena />);
    await rellenar();
    expect(await screen.findByRole('alert')).toHaveTextContent('La contraseña actual no es correcta');
  });

  it('en la cuenta de la demo explica por qué no se puede', () => {
    conUsuario({ is_demo: true });
    render(<CambiarContrasena />);
    expect(screen.getByText(/cuenta de la demo/)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Cambiar contraseña' })).not.toBeInTheDocument();
  });
});
