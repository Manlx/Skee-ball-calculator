import styled from "styled-components"
import { UniversalNav } from "../components/UniversalNavHeader"
import { useSelector } from "react-redux"

const PlayRoundContainer = styled.div`
  height: 100%;
  width: 100%;
`

const boardGameStateSelector = (state: RootState) => state.gameBoardState;

const halfOffTransitionTime = 1000

const svgTextProps: {
  fill: React.CSSProperties['fill']
  fontFamily: React.CSSProperties['fontFamily']
  fontSize: React.CSSProperties['fontSize']
  textAnchor: React.SVGAttributes<SVGTextElement>['textAnchor']
  dominantBaseline: React.SVGAttributes<SVGTextElement>['dominantBaseline']
  pointerEvents: React.SVGAttributes<SVGTextElement>['pointerEvents']
} = {
  fill: "#ffffff",
  fontFamily: "sans-serif",
  fontSize: "20",
  textAnchor: "middle",
  dominantBaseline: "central",
  pointerEvents: 'none'
}

const svgCircleProps = {
  fill: "#2f72b5",
  r: "30"
}

const CircleColorChangeClick = (event: React.MouseEvent<SVGCircleElement, MouseEvent>) => {

  const currentTarget = event.currentTarget

  currentTarget.style.fill = "red"
  setTimeout(() => {

    currentTarget.style.fill = svgCircleProps.fill
  }, halfOffTransitionTime)
}

const SvgCircleWithText: React.FC<{
  x: string,
  y: string,
  text: string | number
  onClick?: React.MouseEventHandler<SVGCircleElement>
}> = ({
  text,
  x,
  y,
  onClick
}) =>
  (
    <>
      <circle
        style={{
          transition: `${halfOffTransitionTime}ms`
        }}
        onClick={event => {
          onClick?.(event)
          CircleColorChangeClick(event)
        }}
        {...svgCircleProps}
        cx={x}
        cy={y}
      />
      <text
        {...svgTextProps}
        x={x}
        y={y}>
        {text}
      </text>
    </>
  )

export const PlayRound: React.FC = () => {

  const boardGameState = useSelector<
    RootState,
    ReturnType<typeof boardGameStateSelector>
  >(boardGameStateSelector)

  return (
    <PlayRoundContainer>
      <UniversalNav></UniversalNav>
      <svg
        viewBox="0 0 300 600"
        xmlns="http://www.w3.org/2000/svg">

        {Object.keys(boardGameState).map(key => {

          const newKey = key as keyof typeof boardGameState

          return (

            <SvgCircleWithText
              key={`${String(boardGameState[newKey].x)}-${String(boardGameState[newKey].y)}-${boardGameState[newKey].scoreValue}`}
              x={String(boardGameState[newKey].x)}
              y={String(boardGameState[newKey].y)}
              text={boardGameState[newKey].scoreValue} />
          )
        })}

      </svg>
    </PlayRoundContainer>
  )
}