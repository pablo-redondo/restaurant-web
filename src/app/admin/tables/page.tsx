'use client';

import { useCallback, useEffect, useState } from 'react';
import { tablesApi, describeApiError } from '@/lib/api';
import type { Table } from '@/types';
import MesaVista from '@/components/mesa/MesaVista';
import ErrorState from '@/components/ErrorState';

type ZoneFilter = 'all' | 'interior' | 'terraza';

function TableCard({ table, onToggle }: { table: Table; onToggle: (t: Table) => void }) {
  const activa = table.is_active;
  return (
    <div className={`flex flex-col items-center rounded-ficha p-5 text-center ${table.capacity > 6 ? 'col-span-2' : ''} ${activa ? 'bg-white' : 'bg-[#E3E9E6] text-tinta-suave'}`}>
      <span className="flex h-[110px] w-full items-center justify-center">
        <MesaVista
          comensales={table.capacity} manzana={activa}
          mesa={activa ? '#DB2A1A' : '#B9C5BF'} silla={activa ? '#0B2219' : '#9FAEA6'} className="max-h-full max-w-full"
        />
      </span>
      <p className="cartel mt-4 text-[28px]">Mesa {table.number}</p>
      <p className="text-[15px]">{table.capacity} personas{activa ? '' : ', inactiva'}</p>
      <button onClick={() => onToggle(table)} aria-label={`${activa ? 'Desactivar' : 'Activar'} mesa ${table.number}`} className={`btn btn-sm mt-4 w-full ${activa ? 'btn-linea' : 'btn-tinta'}`}>
        {activa ? 'Desactivar' : 'Activar'}
      </button>
    </div>
  );
}

export default function AdminTablesPage() {
  const [tables,      setTables]      = useState<Table[]>([]);
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState<string | null>(null);
  const [filter,      setFilter]      = useState<ZoneFilter>('all');
  const [showAdd,     setShowAdd]     = useState(false);
  const [newNumber,   setNewNumber]   = useState('');
  const [newCapacity, setNewCapacity] = useState('');
  const [newLocation, setNewLocation] = useState<'interior' | 'terraza'>('interior');
  const [creating,    setCreating]    = useState(false);
  const [createError, setCreateError] = useState('');
  const [aviso,       setAviso]       = useState('');

  const load = useCallback(() => {
    setLoading(true);
    setError(null);
    tablesApi.list({ includeInactive: true })
      .then(({ tables }) => setTables(tables))
      .catch((err) => setError(describeApiError(err)))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true); setCreateError('');
    try {
      const { table } = await tablesApi.create({
        number: Number(newNumber), capacity: Number(newCapacity), location: newLocation,
      });
      setTables(prev => [...prev, table]);
      setNewNumber(''); setNewCapacity(''); setShowAdd(false);
    } catch (err: unknown) {
      setCreateError((err as { error?: string })?.error ?? 'Error al crear la mesa');
    } finally { setCreating(false); }
  };

  const toggleActive = async (table: Table) => {
    setAviso('');
    try {
      const { table: updated } = await tablesApi.update(table.id, { is_active: !table.is_active });
      setTables(prev => prev.map(t => t.id === updated.id ? updated : t));
    } catch (err) { setAviso(describeApiError(err)); }
  };

  const avlCount = tables.filter(t => t.is_active).length;

  const zonas = (['interior', 'terraza'] as const)
    .filter(z => filter === 'all' || filter === z)
    .map(z => ({ zona: z, mesas: tables.filter(t => t.location === z) }))
    .filter(({ mesas }) => mesas.length > 0);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="flex rounded-full bg-white p-1.5" role="group" aria-label="Zona">
          {(['all', 'interior', 'terraza'] as ZoneFilter[]).map(f => (
            <button
              key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
              className={`min-h-[42px] rounded-full px-5 text-[16px] font-bold transition-colors ${filter === f ? 'bg-tinta text-white' : 'hover:bg-[#EEF2F0]'}`}
            >
              {f === 'all' ? 'Todas' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        {!loading && !error && <p className="px-2">{avlCount} de {tables.length} activas</p>}
        <button onClick={() => setShowAdd(v => !v)} aria-expanded={showAdd} className="btn btn-tomate ml-auto">Añadir mesa</button>
      </div>

      {aviso && <p role="alert" className="aviso-error mb-4">{aviso}</p>}

      {showAdd && (
        <div className="mb-8 rounded-ficha bg-white p-6">
          <h2 className="cartel mb-5 text-[34px]">Nueva mesa</h2>
          <form onSubmit={handleCreate} className="flex flex-wrap items-end gap-4">
            <div>
              <label htmlFor="table-number" className="campo-label">Número</label>
              <input id="table-number" type="number" min={1} required value={newNumber} onChange={e => setNewNumber(e.target.value)} className="campo !w-28" />
            </div>
            <div>
              <label htmlFor="table-capacity" className="campo-label">Capacidad</label>
              <input id="table-capacity" type="number" min={1} max={20} required value={newCapacity} onChange={e => setNewCapacity(e.target.value)} className="campo !w-28" />
            </div>
            <div>
              <label htmlFor="table-zone" className="campo-label">Zona</label>
              <select id="table-zone" value={newLocation} onChange={e => setNewLocation(e.target.value as 'interior' | 'terraza')} className="campo !w-40">
                <option value="interior">Interior</option>
                <option value="terraza">Terraza</option>
              </select>
            </div>
            <button type="submit" disabled={creating} className="btn btn-tinta">{creating ? 'Creando...' : 'Crear'}</button>
            <button type="button" onClick={() => setShowAdd(false)} className="btn btn-linea">Cancelar</button>
          </form>
          {createError && <p role="alert" className="aviso-error mt-4">{createError}</p>}
        </div>
      )}

      {loading ? (
        <p role="status" className="py-14 text-center font-bold">Cargando mesas...</p>
      ) : error ? (
        <ErrorState message={error} onRetry={load} />
      ) : zonas.length === 0 ? (
        <p className="py-14 text-center">No hay mesas para mostrar.</p>
      ) : zonas.map(({ zona, mesas }) => (
        <section key={zona} className="mb-10">
          <h2 className="cartel mb-4 text-[34px] first-letter:uppercase">{zona}</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
            {mesas.map(t => <TableCard key={t.id} table={t} onToggle={toggleActive} />)}
          </div>
        </section>
      ))}
    </div>
  );
}
