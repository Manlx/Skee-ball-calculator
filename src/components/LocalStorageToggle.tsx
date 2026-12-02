import { useEffect, useState } from "react"
import styled from "styled-components"

export const LocalStorageToggleStateKey = "shouldIUseLocalStorageForGlobalState"

const Container = styled.div`
  
  display: flex;
  justify-content: center;
  align-items: center;

  gap: 1rem;

  position: absolute;
  top: 1rem;
`

export const LocalStorageToggle: React.FC = () => {

  const [isChecked, setIsChecked] = useState(Boolean(localStorage.getItem(LocalStorageToggleStateKey)))

  useEffect(() => {

    localStorage.setItem(LocalStorageToggleStateKey, isChecked ? 'yes' : '')
  }, [isChecked])

  return (

    <Container>
      <label htmlFor="">Access LocalStorage</label>

      <input
        style={{
          height: '1rem',
          aspectRatio: 1
        }}
        onChange={(e) => { setIsChecked(e.target.checked) }}
        type="checkbox"
        checked={isChecked} />
    </Container>
  )
}