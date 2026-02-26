export const QuoteAlt = (props) => {
  return (
    <blockquote>
      <p>{props.quote}</p>
      <span>{props.author}</span>
    </blockquote>
  )
}

export const Quote = ({author, quote}) => {
  return (
    <blockquote>
      <p>{quote}</p>
      <span>{author}</span>
    </blockquote>
  )
}

// const props = {
//   author: "Jules Vernes",
//   quote: "Lorem",
// }

