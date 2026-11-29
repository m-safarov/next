import Link from "next/link"
  interface Users{
    id:number
    name:string
   }
export  const data:Users[] = [
    {
      id: 1,
      name: 'suhrob',
    },
    {
      id: 2,
      name: 'manucher',
    },
    {
      id: 3,
      name: 'farhod',
    },
    {
      id: 4,
      name: 'behruz',
    },
    {
      id: 5,
      name: 'firuz',
    },
    {
      id: 6,
      name: 'rustam',
    },
    {
      id: 7,
      name: 'alisher',
    },
    {
      id: 8,
      name: 'komron',
    },
    {
      id: 9,
      name: 'davlat',
    },
    {
      id: 10,
      name: 'shohrukh',
    },
  ]
const Home = () => {
  return (
    <div>
      <div className="flex w-[80%] m-auto flex-wrap gap-10">
        {
          data.map((el)=>{
            return <div className="w-[300px] h-[300px] border border-[gray] p-10" key={el.id}>
              <h1>{el.name}</h1>
              <Link className="border p-1 rounded-xl" href={`/home/${el.id}`}>info</Link>
            </div>
          })
        }
      </div>
    </div>
  )
}
export default Home
