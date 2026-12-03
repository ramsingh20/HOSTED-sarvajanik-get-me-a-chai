import React from 'react'

const About = () => {
  return (
    <div className='container mx-auto px-8 md:px-4 py-8 '>
        <h1 className="text-3xl font-semibold mb-4">About Get Me a Chai</h1>
        <p className="text-lg mb-6">Get Me a Chai is a platform that allows content creators to receive support from their fans. Fans can contribute to help creators fund their projects and continue making great content.</p>
        <h2 className="text-2xl font-semibold mb-4">How It Works</h2>
        <div className="text-lg">
            <p className="mb-4">1. Creators set up a profile and share their content.</p>
            <p className="mb-4">2. Fans can support creators by contributing funds.</p>
            <p className="mb-4">3. Creators receive the funds and can use them to fund their projects.</p>
        </div>

        <h2 className="text-2xl font-semibold mb-4">Benefits for Creators</h2>
        <ul className="list-disc pl-5 text-lg">
            <li className="mb-2">Receive financial support from your fans</li>
            <li className="mb-2">Fund your projects and continue creating great content</li>
            <li className="mb-2">Build a stronger connection with your audience</li>
        </ul>

        <h2 className="text-2xl font-semibold mb-4">Benefits for Fans</h2>
        <ul className="list-disc pl-5 text-lg">
            <li className="mb-2">Support your favorite creators and help them fund their projects</li>
            <li className="mb-2">Get exclusive content and early access to new releases</li>
            <li className="mb-2">Build a stronger connection with your favorite creators</li>
        </ul>
        
        <h2 className="text-2xl font-semibold mb-4">Benefits for Collaboration</h2>
        <ul className="list-disc pl-5 text-lg">
            <li className="mb-2">Unlock new opportunities for creators and fans to work together</li>
            <li className="mb-2">Expand your network and connect with like-minded individuals</li>
            <li className="mb-2">Combine resources and create something amazing together</li>
        </ul>
        
        <h2 className="text-2xl font-semibold mb-4">Community Engagement</h2>
        <ul className="list-disc pl-5 text-lg">
            <li className="mb-2">Interact with your favorite creators and other fans</li>
            <li className="mb-2">Participate in discussions and share your thoughts</li>
            <li className="mb-2">Receive updates and news about your favorite creators</li>
        </ul>

    </div>
  )
}

export default About

export const metadata = {
    title: "About - Get me A Chai",
}