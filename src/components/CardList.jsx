import { Card } from "./Card"

export const CardList = ({ articles }) => {
  return (
    <div className="container">
      <div className="row gy-3">

        {articles.length === 0 && <div>Nous n'avons pas d'articles actuellement</div>}

        {articles
          .map(article => {
            return (
              <div className="col-md-4" key={article.id}>
                <Card title={article.title}
                  image={article.image}
                  description={article.desc}
                />
              </div>
            )
          })}

      </div>
    </div>
  )
}
