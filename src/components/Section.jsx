export const Section = ({ title, image, children }) => {
  return (
    <section>
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h2>{title}</h2>
            {children}
          </div>

          <div className="col-md-6">
            <img className="img-fluid" src={image} alt="" />
          </div>
        </div>
      </div>
    </section>
  )
}
