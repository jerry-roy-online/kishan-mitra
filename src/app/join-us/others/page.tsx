"use client"

import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const otherRoles = [
  {
    id: 'vendor',
    title: 'Vendor/Supplier',
    emoji: '🏪',
    description: 'Join as a vendor to supply farming equipment, seeds, fertilizers, and other agricultural products.',
    color: 'bg-blue-50 border-blue-200 hover:bg-blue-100',
    buttonColor: 'bg-blue-600 hover:bg-blue-700'
  },
  {
    id: 'agriculture-doctor',
    title: 'Agriculture Doctor',
    emoji: '⚕️',
    description: 'Register as an agriculture specialist to provide expert advice and consultation to farmers.',
    color: 'bg-purple-50 border-purple-200 hover:bg-purple-100',
    buttonColor: 'bg-purple-600 hover:bg-purple-700'
  },
  {
    id: 'veterinary-doctor',
    title: 'Veterinary Doctor',
    emoji: '🐄',
    description: 'Join as a veterinary doctor to provide animal healthcare services and expert advice.',
    color: 'bg-indigo-50 border-indigo-200 hover:bg-indigo-100',
    buttonColor: 'bg-indigo-600 hover:bg-indigo-700'
  },
  {
    id: 'lab-tester',
    title: 'Lab Tester',
    emoji: '🧪',
    description: 'Register as a lab tester to provide soil testing, crop analysis, and quality assurance services.',
    color: 'bg-teal-50 border-teal-200 hover:bg-teal-100',
    buttonColor: 'bg-teal-600 hover:bg-teal-700'
  },
  {
    id: 'machinery-rental',
    title: 'Machinery Rental Provider',
    emoji: '🚜',
    description: 'Join to rent out agricultural machinery, tractors, and farming equipment to farmers.',
    color: 'bg-orange-50 border-orange-200 hover:bg-orange-100',
    buttonColor: 'bg-orange-600 hover:bg-orange-700'
  },
  {
    id: 'buyer-trader',
    title: 'Buyer/Trader',
    emoji: '🛒',
    description: 'Register as a buyer or trader to purchase agricultural produce directly from farmers.',
    color: 'bg-cyan-50 border-cyan-200 hover:bg-cyan-100',
    buttonColor: 'bg-cyan-600 hover:bg-cyan-700'
  },
  {
    id: 'transport-provider',
    title: 'Transport Provider',
    emoji: '🚛',
    description: 'Join as a transport provider to offer logistics and transportation services for agricultural goods.',
    color: 'bg-amber-50 border-amber-200 hover:bg-amber-100',
    buttonColor: 'bg-amber-600 hover:bg-amber-700'
  },
  {
    id: 'trainer-expert',
    title: 'Trainer/Expert',
    emoji: '👨‍🏫',
    description: 'Register as a trainer to provide agricultural education, training, and expert guidance.',
    color: 'bg-pink-50 border-pink-200 hover:bg-pink-100',
    buttonColor: 'bg-pink-600 hover:bg-pink-700'
  },
  {
    id: 'government-finance',
    title: 'Government/Finance',
    emoji: '🏛️',
    description: 'Join as a government representative or financial institution to provide schemes and loans.',
    color: 'bg-slate-50 border-slate-200 hover:bg-slate-100',
    buttonColor: 'bg-slate-600 hover:bg-slate-700'
  },
  {
    id: 'news-data-provider',
    title: 'News & Data Provider',
    emoji: '📰',
    description: 'Register as a news and data provider to share agricultural news, market prices, and insights.',
    color: 'bg-emerald-50 border-emerald-200 hover:bg-emerald-100',
    buttonColor: 'bg-emerald-600 hover:bg-emerald-700'
  }
]

export default function OthersPage() {
  const router = useRouter()

  const handleRoleSelect = (roleId: string) => {
    router.push(`/join-us/form?role=${roleId}`)
  }

  const handleBack = () => {
    router.push('/join-us')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12 px-4" suppressHydrationWarning={true}>
      <div className="max-w-6xl mx-auto" suppressHydrationWarning={true}>
        <div className="text-center mb-12" suppressHydrationWarning={true}>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Other Agricultural Roles</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from various specialized roles in the agricultural ecosystem.
          </p>
        </div>

        {/* Back Button */}
        <div className="mb-8" suppressHydrationWarning={true}>
          <Button 
            variant="outline" 
            onClick={handleBack}
            className="mb-4"
          >
            ← Back to Main Roles
          </Button>
        </div>

        {/* Other Roles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" suppressHydrationWarning={true}>
          {otherRoles.map((role) => (
            <Card key={role.id} className={`${role.color} transition-all duration-300 hover:scale-105 cursor-pointer`} suppressHydrationWarning={true}>
              <CardHeader className="text-center" suppressHydrationWarning={true}>
                <div className="text-4xl mb-2" suppressHydrationWarning={true}>{role.emoji}</div>
                <CardTitle className="text-lg" suppressHydrationWarning={true}>{role.title}</CardTitle>
              </CardHeader>
              <CardContent suppressHydrationWarning={true}>
                <CardDescription className="text-sm text-gray-600 mb-4" suppressHydrationWarning={true}>
                  {role.description}
                </CardDescription>
                <Button 
                  className={`w-full ${role.buttonColor} text-white`}
                  onClick={() => handleRoleSelect(role.id)}
                >
                  Register as {role.title}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}