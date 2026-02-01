import { useState } from 'react'
import { createFileRoute, redirect } from '@tanstack/react-router'
import CharacterContent from '@/components/CharacterContent'
import { normalsCammy } from '@/data/normalsData'
import { modernCammy } from '@/data/modernNormals'
import Cammy from '@/images/character_cammy_l.png'
import { getTech } from '@/services/tech.api'

export const Route = createFileRoute('/character/cammy')({
  component: RouteComponent,
  beforeLoad: ({ context }) => {
    if (!context.authState.isAuthenticated) {
      throw redirect({ to: '/' })
    }
  },
  loader: async () => {
    try {
      const data = await getTech({ data: { character: 'Cammy' } })
      return data
    } catch (error) {
      console.error('Error fetching tech: ', error)
      return { error: 'failed to load tech' }
    }
  },
})

function RouteComponent() {
  const data = Route.useLoaderData()
  const comboData = new Array()
  const okiData = new Array()
  const [normalsChange, setNormalsChange] = useState(normalsCammy)

  const controlScheme = (e: boolean) => {
    setNormalsChange(e ? modernCammy : normalsCammy)
  }

  if (Array.isArray(data)) {
    data.forEach((value: any) => {
      if (value.tech_type === 'combos/bnb') {
        comboData.push(value.tech)
      }

      if (value.tech_type === 'oki/setplay') {
        okiData.push(value.tech)
      }
    })
  }

  return (
    <div>
      <CharacterContent
        normals={normalsChange}
        headerImg={Cammy}
        character="Cammy"
        combo={comboData}
        oki={okiData}
        control={(e) => controlScheme(e)}
      />
    </div>
  )
}
