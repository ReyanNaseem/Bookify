import React from 'react'
import { Hero } from '../components/Home/Hero'
import {RecentlyAdded} from '../components/Home/RecentlyAdded'

export const Home = () => {
  return (
    <div className='min-h-screen'>
      <Hero />
      <RecentlyAdded />
    </div>
  )
}
