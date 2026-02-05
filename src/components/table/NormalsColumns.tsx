import { createColumnHelper } from '@tanstack/table-core'

const columnHelper = createColumnHelper()

export const normalsColumns = [
  columnHelper.accessor('normal', {
    header: () => <span>Normal</span>,
    cell: (info) => info.getValue(),
    footer: (info) => info.column.id,
  }),
  columnHelper.accessor('startup', {
    cell: (info) => <span>{info.getValue()}</span>,
    header: () => <span>Startup</span>,
    footer: (info) => info.column.id,
  }),
  columnHelper.accessor('onHit', {
    header: () => <span>On Hit</span>,
    cell: (info) => info.renderValue(),
    footer: (info) => info.column.id,
  }),
  columnHelper.accessor('onBlock', {
    header: () => <span>On Block</span>,
    footer: (info) => info.column.id,
  }),
]

export const imageColumns = [
  columnHelper.accessor('normal', {
    header: () => <span>Normal</span>,
    cell: (info) => {
      if (Array.isArray(info.getValue())) {
        return (
          <div className="flex flex-row gap-1">
            {info.getValue().map((src: string, i: number) => (
              <img key={i} src={src} alt="Normal" className="w-6 h-6" />
            ))}
          </div>
        )
      } else {
        return <img src={info.getValue()} alt="Normal" className="w-6 h-6" />
      }
    },
    footer: (info) => info.column.id,
  }),
  columnHelper.accessor('startup', {
    cell: (info) => <span>{info.getValue()}</span>,
    header: () => <span>Startup</span>,
    footer: (info) => info.column.id,
  }),
  columnHelper.accessor('onHit', {
    header: () => <span>On Hit</span>,
    cell: (info) => info.renderValue(),
    footer: (info) => info.column.id,
  }),
  columnHelper.accessor('onBlock', {
    header: () => <span>On Block</span>,
    footer: (info) => info.column.id,
  }),
]
