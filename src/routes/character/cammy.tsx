import { useState } from 'react'
import { createFileRoute, redirect } from '@tanstack/react-router'
import CharacterContent from '@/components/CharacterContent'
import { normalsCammy } from '@/data/normalsData'
import { modernCammy } from '@/data/modernNormals'
import Cammy from '@/images/character_cammy_l.png'
import { getTech } from '@/services/tech.api'
import { normalsImageCammy } from '@/data/normalsDataImage'
import { modernImageCammy } from '@/data/modernNormalsImage'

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
  const [currIcon, setCurrIcon] = useState('')
  const [trackControl, setTrackControl] = useState(false)

  const controlScheme = (e: boolean) => {
    setTrackControl(e)
    if (e) {
      setNormalsChange(modernImageCammy)
      if (currIcon === 'In-game Icons') {
        setNormalsChange(modernImageCammy)
      } else {
        setNormalsChange(modernCammy)
      }
    } else {
      if (currIcon === 'In-game Icons') {
        setNormalsChange(normalsImageCammy)
      } else {
        setNormalsChange(normalsCammy)
      }
    }
  }

  const normalsToImage = (e: any) => {
    setCurrIcon(e)
    if (trackControl) {
      if (e === 'In-game Icons') {
        setNormalsChange(modernImageCammy)
      } else {
        setNormalsChange(modernCammy)
      }
    } else {
      if (e === 'In-game Icons') {
        setNormalsChange(normalsImageCammy)
      } else {
        setNormalsChange(normalsCammy)
      }
    }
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
        normalsToImage={(e) => normalsToImage(e)}
      />
    </div>
  )
}
