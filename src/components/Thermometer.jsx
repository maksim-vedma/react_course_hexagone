import { useCount } from "../hooks/useCount";
import { Button } from "./Button.jsx";

export const Thermometer = ({initialTemperature}) => {
  const {count: temperature, setCount: setTemperature, increment } = useCount(initialTemperature, -100, 300);
  const temperatureStyle = temperature >= 25 ? "text-danger" : temperature < 0 ? "text-primary" : "text-warning";

  return (
    <div>
      Thermometer component:
      <div>
        <Button color="primary" onClick={() => increment(-1)}>Refroidir</Button>
          <span className={temperatureStyle + " px-3 h3"}>{temperature}°</span>
        <Button color="danger" onClick={() => increment(1)}>Chauffer</Button>
      </div>
    </div>
  )
}
