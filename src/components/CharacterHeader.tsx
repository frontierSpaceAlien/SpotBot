import { useState } from 'react'
import Switch from '@mui/material/Switch'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormControl'
import { toast } from 'sonner'
import Classic from '@/images/controlScheme/24px-SF6_Classic.png'
import Modern from '@/images/controlScheme/24px-SF6_Modern.png'

interface CharacterHeaderProps {
  image: any
  character: string
  control: (e: any) => void
  notation: (e: string) => void
  normalsToImage: (e: any) => void
}

export default function CharacterHeader({
  image,
  character,
  control,
  notation,
  normalsToImage,
}: CharacterHeaderProps) {
  const [changeControl, setControl] = useState(Classic)

  const handleControlChange = (e: any) => {
    setControl(e ? Modern : Classic)
    toast.success(`Changed control scheme to ${e ? 'Modern' : 'Classic'}`)
    control(e)
  }

  const handleOnChangeNotation = (e: any) => {
    notation(e)
    normalsToImage(e)
  }

  return (
    <div>
      <header className="p-1 rounded flex flex-row items-center ">
        <img
          className="w-10 rounded-full select-none border border-gray-300"
          src={image}
          draggable={false}
        />
        <span className="text-white font-semibold p-1.5">{character}</span>
        <img
          className="p-1.5"
          src={changeControl}
          alt={`${changeControl} Control Scheme`}
        />
        <Switch
          color="warning"
          onChange={(e) => handleControlChange(e.target.checked)}
        />
        <FormControl size="small">
          <Select
            labelId="change-button-notation"
            style={{
              backgroundColor: 'white',
              color: 'black',
            }}
            onChange={(e) => handleOnChangeNotation(e.target.value)}
          >
            <MenuItem value={'In-game Icons'}>In-game Icons</MenuItem>
            <MenuItem value={'Numpad'}>Numpad</MenuItem>
            <MenuItem value={'Xbox'}>Xbox</MenuItem>
            <MenuItem value={'Playstation'}>Playstation</MenuItem>
            <MenuItem value={'Nintendo Switch'}>Nintendo Switch</MenuItem>
          </Select>
        </FormControl>
      </header>
    </div>
  )
}
