import { Button } from "./Button"

export const Card = ({image, title, description, children}) => {
  return (
    <div className="card">
      <img src={image} className="card-img-top" alt="..." />
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{description}</p>
        <a href="#" className="btn btn-primary">Lire plus</a>
        {/* <Button color="danger" /> */}
      </div>
    </div>
  )
}

