import { render, screen, waitFor } from '@testing-library/react';
import { AuthProvider, useAuth } from './AuthContext';
import { authApi, ApiRequestError } from '@/lib/api';

jest.mock('@/lib/api', () => ({ ...jest.requireActual('@/lib/api'), authApi: { me: jest.fn() } }));

const Estado = () => <p>{useAuth().loading ? 'cargando' : 'listo'}</p>;

describe('Sesión guardada al recargar', () => {
  it.each([
    ['se borra si ha caducado', new ApiRequestError('http', 'x', { status: 401 }), null],
    ['se borra si la cuenta ya no existe', new ApiRequestError('http', 'x', { status: 404 }), null],
    ['se conserva si se alcanza el límite de peticiones', new ApiRequestError('http', 'x', { status: 429 }), 'abc'],
    ['se conserva si la API falla', new ApiRequestError('http', 'x', { status: 500 }), 'abc'],
    ['se conserva sin conexión', new ApiRequestError('network', 'x'), 'abc'],
  ])('%s', async (_caso, error, esperado) => {
    localStorage.setItem('token', 'abc');
    (authApi.me as jest.Mock).mockRejectedValueOnce(error);
    render(<AuthProvider><Estado /></AuthProvider>);
    await waitFor(() => expect(screen.getByText('listo')).toBeInTheDocument());
    expect(localStorage.getItem('token')).toBe(esperado);
  });
});
