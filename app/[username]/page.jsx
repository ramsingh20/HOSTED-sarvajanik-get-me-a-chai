import React from 'react'

const Username = ({params}) => {
  return (
    <>
      Username: {params.username}
      <div className='cover w-full bg-red-500  relative'>
        <img className='object-cover w-full h-full ' src="https://c10.patreonusercontent.com/4/patreon-media/p/campaign/4842667/452146dcfeb04f38853368f554aadde1/eyJ3IjoxOTIwLCJ3ZSI6MX0%3D/20.gif?token-hash=EK1brQQlOpY-kVgFsb962p6KyCJo-pbTl4Ct1TF7lyk%3D&token-time=1796342400"  />
        <div className='absolute bottom-0 right-[50%]'>
          <img width={85} height={85} src="https://img.freepik.com/premium-photo/cute-ginger-cat-sitting-looking-camera-isolated-white-background_270100-2630.jpg?w=2000" />
        </div>
      </div>
    </>
  )
}

export default Username