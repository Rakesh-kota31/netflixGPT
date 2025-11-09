export const capitalize = (str) => {
  return str
    .split("_")                // split into words
    .map(word => 
      word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    )
    .join(" ");                // join back to string
}

