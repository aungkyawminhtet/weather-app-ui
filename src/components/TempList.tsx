import { tempLists } from '../constant/data'

const TempList = () => {
  return (
    <div className='grid grid-cols-2 md:grid-cols-4 gap-4 flex-wrap fade-in w-full'>
      {
        tempLists.map((item) => (
            <div key={item.id} className='flex flex-col border border-gray-400 bg-gray-100/8 rounded-xl px-5 py-4 space-y-2'>
                <span className='text-white font-mono'>{item.name}</span>
                <span className='text-white font-sans text-2xl'>{item.temp}</span>
            </div>
        ))
      }
    </div>
  )
}

export default TempList
