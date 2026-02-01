import { useState } from 'react'
import { createFileRoute, redirect } from '@tanstack/react-router'
import CharacterContent from '@/components/CharacterContent'
import { normalsLily } from '@/data/normalsData'
import { modernLily } from '@/data/modernNormals'
import Lily from '@/images/character_lily_l.png'
import { getTech } from '@/services/tech.api'

export const Route = createFileRoute('/character/lily')({
  component: RouteComponent,
  beforeLoad: ({ context }) => {
    if (!context.authState.isAuthenticated) {
      throw redirect({ to: '/' })
    }
  },
  loader: async () => {
    try {
      const data = await getTech({ data: { character: 'Lily' } })
      return data
    } catch (error) {
      console.error('Error fetching tech: ', error)
      return { error: 'failed to load tech' }
    }
  },
})

function RouteComponent() {
  const data = Route.useLoaderData()
  const [normalsChange, setNormalsChange] = useState(normalsLily)

  const controlScheme = (e: boolean) => {
    setNormalsChange(e ? modernLily : normalsLily)
  }
  const comboData = new Array()
  const okiData = new Array()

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
        headerImg={Lily}
        character="Lily"
        combo={comboData}
        oki={okiData}
        control={(e) => controlScheme(e)}
      />
    </div>
  )
}
