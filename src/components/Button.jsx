export const Button = ({text, color = "primary", size = "md", className, children, ...rest }) => {
  return (
    <button className={"btn btn-" + color + " btn-" + size + " " + className}
      {...rest}
    >
      {children}
    </button>


  )
}
