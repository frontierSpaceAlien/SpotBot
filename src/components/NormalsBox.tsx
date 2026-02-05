import { useEffect, useState } from 'react'
import { imageColumns, normalsColumns } from './table/NormalsColumns'
import NormalsTable from './table/NormalsTable'

interface NormalsBoxProps {
  character: Array<any>
  notation: string
}

export default function NormalsBox({ character, notation }: NormalsBoxProps) {
  const [columns, setColumns] = useState(normalsColumns)

  useEffect(() => {
    if (
      notation === 'In-game Icons' ||
      notation === 'Xbox' ||
      notation === 'Playstation' ||
      notation === 'Nintendo Switch'
    ) {
      setColumns(imageColumns)
    } else {
      setColumns(normalsColumns)
    }
  }, [notation])

  console.log(columns)

  return (
    <div className="max-w-5xl">
      <div className="bg-[#161616] p-5 border border-gray-400 rounded rounded-b-none">
        <div className="flex justify-between items-center">
          <p className="text-white font-semibold uppercase text-lg">Normals</p>
        </div>
      </div>
      <div className="bg-[#161616] p-5 max-h-128 border border-gray-400 rounded overflow-y-auto border-t-0 rounded-t-none scrollbar">
        <NormalsTable data={character} columns={columns} />
      </div>
    </div>
  )
}
