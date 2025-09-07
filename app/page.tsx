import React from 'react'
import Navbar from '@/components/Navbar'
import AumSipCards from '@/components/cards/AumSipcards'
import TimeRangeFilter from '@/components/Layout/TimeRangeFilter'
import TransactionStats from '@/components/dashboard/TransactionStats'
import ClientsBubbleChart from '@/components/charts/ClientsBubbleChart'
import SipBusinessChart from '@/components/cards/SipBusinessChart'
import MonthlyMISChart from '@/components/cards/MonthlyMISChart'
const page = () => (
  <main>
    <Navbar />
    <AumSipCards />
    <TimeRangeFilter/>
    <TransactionStats/>
    <ClientsBubbleChart/>
    <SipBusinessChart/>
    <MonthlyMISChart/>
  </main>
)

export default page