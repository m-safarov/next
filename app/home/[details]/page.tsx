import { data } from "../page"

const Details = async({params}:{params:{details:string}}) => {
  const {details} = await params
  const user = data.find((el)=>el.id===Number(details))

  return (
    <div>
      <h1>{user?.name}</h1>
      <h1>{user?.id}</h1>
    </div>
  )
}
export default Details
