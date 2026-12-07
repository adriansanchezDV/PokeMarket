import { PageIntro } from '@/components/common/PreviewSection';
import { PreviewTable } from '@/components/common/PreviewTable';

const adminSections = {
  users: {
    title: 'Usuarios',
    description: 'Consulta las cuentas y sus roles en PokéMarket.',
    columns: ['Usuario', 'Correo electrónico', 'Rol', 'Acciones'],
    search: 'Buscar usuario',
    filter: 'Rol',
    notice: 'El listado y las acciones de bloqueo están en preparación.',
  },
  sellers: {
    title: 'Vendedores',
    description: 'Consulta los perfiles comerciales y su estado de actividad.',
    columns: ['Tienda', 'Vendedor', 'Estado', 'Acciones'],
    search: 'Buscar vendedor',
    filter: 'Estado comercial',
    notice: 'La consulta de perfiles comerciales y la moderación están en preparación.',
  },
  sets: {
    title: 'Expansiones',
    description: 'Prepara la consulta y sincronización del catálogo de expansiones.',
    columns: ['Expansión', 'Serie', 'Fecha', 'Acciones'],
    search: 'Buscar expansión',
    action: 'Sincronizar expansión',
    notice: 'La sincronización se habilitará con un identificador de expansión válido de TCGdex.',
  },
  cards: {
    title: 'Cartas',
    description: 'Consulta las cartas oficiales y prepara su sincronización.',
    columns: ['Carta', 'Número', 'Expansión', 'Acciones'],
    search: 'Buscar carta',
    action: 'Sincronizar cartas',
    notice:
      'Aquí se podrán sincronizar cartas individuales o por expansión cuando esté disponible la integración.',
  },
};

export function AdminSectionPage({ section }: { section: keyof typeof adminSections }) {
  const { title, description, columns, search, notice } = adminSections[section];
  const options = adminSections[section];
  return (
    <div className="space-y-5">
      <PageIntro
        title={title}
        description={description}
        parent={{ label: 'Administración', to: '/admin' }}
      />
      <PreviewTable
        title={title}
        columns={columns}
        search={search}
        description={notice}
        filter={'filter' in options ? options.filter : undefined}
        action={'action' in options ? options.action : undefined}
      />
    </div>
  );
}
