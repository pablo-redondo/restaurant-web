'use client';

import { useCallback, useEffect, useState } from 'react';
import { tablesApi, describeApiError } from '@/lib/api';
import type { Table } from '@/types';
import MesaPlano from '@/components/MesaPlano';
import PlanoSala from '@/components/PlanoSala';
import ErrorState from '@/components/ErrorState';

type ZoneFilter = 'all' | 'interior' | 'terraza';

function TableCard({ table, onToggle }: { table: Table; onToggle: (t: Table) => void }) {
  const activa = table.is_active;
  return (
    <li className="flex flex-col items-center p-2 sm:min-w-[136px] sm:p-3 text-center">
      <span className="flex h-[84px] w-full items-center justify-center">
        <MesaPlano plazas={table.capacity} mesa={activa ? '#172E22' : '#B9C2BA'} silla={activa ? '#7AAD94' : '#D3D9D2'} className="max-w-full" />
      </span>
      <p className="titulo mt-3 text-[18px] text-forest">Mesa {table.number}</p>
      <p className="mt-1 text-[15px] text-texto">{table.capacity} personas{activa ? '' : ', inactiva'}</p>
      <button onClick={() => onToggle(table)} aria-label={`${activa ? 'Desactivar' : 'Activar'} mesa ${table.number}`} className={`btn btn-sm mt-3 w-full ${activa ? 'btn-linea bg-white/70' : 'btn-bosque'}`}>
        {activa ? 'Desactivar' : 'Activar'}
      </button>
    </li>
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
        <div className="flex rounded-card border border-forest-200 bg-white p-1" role="group" aria-label="Zona">
          {(['all', 'interior', 'terraza'] as ZoneFilter[]).map(f => (
            <button
              key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
              className={`pastilla ${filter === f ? 'bg-forest text-white' : 'text-forest hover:bg-forest-100'}`}
            >
              {f === 'all' ? 'Todas' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        {!loading && !error && <p className="px-2">{avlCount} de {tables.length} activas</p>}
        <button onClick={() => setShowAdd(v => !v)} aria-expanded={showAdd} className="btn btn-lima ml-auto">Añadir mesa</button>
      </div>

      {aviso && <p role="alert" className="aviso-error mb-4">{aviso}</p>}

      {showAdd && (
        <div className="mb-8 tarjeta p-6">
          <h2 className="titulo mb-5 titulo-sm text-forest">Nueva mesa</h2>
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
            <button type="submit" disabled={creating} className="btn btn-bosque">{creating ? 'Creando...' : 'Crear'}</button>
            <button type="button" onClick={() => setShowAdd(false)} className="btn btn-linea">Cancelar</button>
          </form>
          {createError && <p role="alert" className="aviso-error mt-4">{createError}</p>}
        </div>
      )}

      {loading ? (
        <div role="status" className="esqueleto h-[420px]"><span className="sr-only">Cargando mesas...</span></div>
      ) : error ? (
        <ErrorState message={error} onRetry={load} />
      ) : zonas.length === 0 ? (
        <p className="py-14 text-center">No hay mesas para mostrar.</p>
      ) : <div className={`grid items-start gap-8 ${zonas.length > 1 ? '2xl:grid-cols-2' : ''}`}>{zonas.map(({ zona, mesas }) => (
        <section key={zona} className="min-w-0">
          <h2 className="titulo mb-4 titulo-sm text-forest first-letter:uppercase">{zona}</h2>
          <PlanoSala zona={zona}>
            {mesas.map(t => <TableCard key={t.id} table={t} onToggle={toggleActive} />)}
          </PlanoSala>
        </section>
      ))}</div>}
    </div>
  );
}
