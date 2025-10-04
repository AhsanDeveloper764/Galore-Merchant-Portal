import React from 'react'
import Layout from '../components/Layout';
import { Button } from 'antd';


const DisputeHandling = () => {
   return (
    <Layout>
    <section className="w-[700px] contentABC !bg-[var(--background2)] !p-7">
    <h1 className='!text-[14px] poppins-semibold !text-[#171717]'>Refund Dispute Handling</h1>
    <form className="max-w-12xl mx-auto bg-white rounded space-y-12">
      <div className="flex items-center justify-between select-abc">
        <label className="text-[13px] poppins-regular text-[#171717] mb-1">Reason for Processing:</label>
        <select className="border border-gray-300 cursor-pointer rounded px-3 py-2 
        focus:outline-none  abc-dispute">
          <option>Refund</option>
          <option>Exchange</option>
          <option>Refuse to compensate</option>
        </select>
      </div>

      <div className="flex items-start justify-between">
        <label className="text-[13px] poppins-regular text-[#171717] mb-1">Additional explanation:</label>
      <div className="flex items-start gap-2" >
        <textarea
          maxLength={200}
          rows={4}
          placeholder="Type your explanation here..."
          className="w-[295px] h-[150px] border border-gray-300 rounded px-3 py-2 focus:outline-none resize-none poppins-regular
          text-[14px]">
        </textarea>
        <p className="text-right text-[9px] text-gray-400 poppins-regular">78/200 Characters</p>
      </div>
      </div>

      <div className="flex items-center justify-between">
        <label className="text-[13px] poppins-regular text-[#171717] mb-1">Upload proof:</label>
        <div className="flex items-center border border-gray-300 p-2 rounded overflow-hidden">
          <input
            type="file"
            className="block w-[355px] text-sm text-[#171717] file:mr-4 file:py-1 file:px-4 file:rounded-l file:border border-black ml-3 file:bg-[#EBEBEB] file:text-black poppins-regular"/>
        </div>
      </div>
      <div className='p-4'>
      <ul className="text-[13px] poppins-regular text-[#171717] list-disc">
        <li>Supported Formats: Images, audio files, video files, and compressed files (like ZIP).</li>
        <li>Size Limit: Up to 100 MB.</li>
      </ul>
      </div>


      <div className="flex justify-end space-x-2">
        <button type='submit' className="bg-[var(--LightOrange)] text-[14px] text-white poppins-medium px-8 
        rounded-none cursor-pointer hover:border hover:*:border-[var(--LightOrange)] 
        hover:text-[var(--LightOrange)] hover:bg-white">Submit</button>
        <button  type='submit' className=" text-[14px] border border-[var(--LightOrange)] 
        text-[var(--LightOrange)] poppins-medium px-8 py-1.5 rounded-none hover:bg-[var(--LightOrange)]
        hover:text-white cursor-pointer">Cancel</button>
      </div>
    </form>
   </section>
  </Layout>
  )
}

export default DisputeHandling