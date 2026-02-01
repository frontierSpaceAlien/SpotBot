import { useState } from 'react'
import { createFileRoute, redirect } from '@tanstack/react-router'
import CharacterContent from '@/components/CharacterContent'
import { normalsDeeJay } from '@/data/normalsData'
import { modernDeeJay } from '@/data/modernNormals'
import DeeJay from '@/images/character_deejay_l.png'
import { getTech } from '@/services/tech.api'

export const Route = createFileRoute('/character/deejay')({
  component: RouteComponent,
  beforeLoad: ({ context }) => {
    if (!context.authState.isAuthenticated) {
      throw redirect({ to: '/' })
    }
  },
  loader: async () => {
    try {
      const data = await getTech({ data: { character: 'Dee Jay' } })
      return data
    } catch (error) {
      console.error('Error fetching tech: ', error)
      return { error: 'failed to load tech' }
    }
  },
})

function RouteComponent() {
  const data = Route.useLoaderData()
  const [normalsChange, setNormalsChange] = useState(normalsDeeJay)

  const controlScheme = (e: boolean) => {
    setNormalsChange(e ? modernDeeJay : normalsDeeJay)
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
        headerImg={DeeJay}
        character="Dee Jay"
        combo={comboData}
        oki={okiData}
        control={(e) => controlScheme(e)}
      />
    </div>
  )
}
