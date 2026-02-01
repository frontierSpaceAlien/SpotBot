import { useState } from 'react'
import { createFileRoute, redirect } from '@tanstack/react-router'
import CharacterContent from '@/components/CharacterContent'
import { normalsElena } from '@/data/normalsData'
import { modernElena } from '@/data/modernNormals'
import Elena from '@/images/character_elena_l.png'
import { getTech } from '@/services/tech.api'

export const Route = createFileRoute('/character/elena')({
  component: RouteComponent,
  beforeLoad: ({ context }) => {
    if (!context.authState.isAuthenticated) {
      throw redirect({ to: '/' })
    }
  },
  loader: async () => {
    try {
      const data = await getTech({ data: { character: 'Elena' } })
      return data
    } catch (error) {
      console.error('Error fetching tech: ', error)
      return { error: 'failed to load tech' }
    }
  },
})

function RouteComponent() {
  const data = Route.useLoaderData()
  const [normalsChange, setNormalsChange] = useState(normalsElena)

  const controlScheme = (e: boolean) => {
    setNormalsChange(e ? modernElena : normalsElena)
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
        headerImg={Elena}
        character="Elena"
        combo={comboData}
        oki={okiData}
        control={(e) => controlScheme(e)}
      />
    </div>
  )
}
