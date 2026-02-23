'use client'

import { useState } from 'react'
import { Search, Camera, CheckCircle, XCircle, AlertTriangle, Info, Menu, X } from 'lucide-react'

// Database of halal/haram status for common foods and ingredients
const foodDatabase: Record<string, { status: 'halal' | 'haram' | 'doubtful' | 'unknown'; notes: string }> = {
  // HALAL Foods
  'chicken': { status: 'halal', notes: 'Halal when slaughtered properly' },
  'beef': { status: 'halal', notes: 'Halal when slaughtered properly' },
  'lamb': { status: 'halal', notes: 'Halal when slaughtered properly' },
  'fish': { status: 'halal', notes: 'All fish are halal' },
  'salmon': { status: 'halal', notes: 'Halal - all fish are permissible' },
  'tuna': { status: 'halal', notes: 'Halal - all fish are permissible' },
  'rice': { status: 'halal', notes: 'Halal' },
  'bread': { status: 'halal', notes: 'Check ingredients for alcohol' },
  'vegetables': { status: 'halal', notes: 'All fresh vegetables are halal' },
  'fruits': { status: 'halal', notes: 'All fresh fruits are halal' },
  'eggs': { status: 'halal', notes: 'Halal if from halal source' },
  'milk': { status: 'halal', notes: 'Halal if from halal source' },
  'cheese': { status: 'halal', notes: 'Check for rennet source' },
  'olive oil': { status: 'halal', notes: 'Halal' },
  'honey': { status: 'halal', notes: 'Halal' },
  'dates': { status: 'halal', notes: 'Halal' },
  'water': { status: 'halal', notes: 'Halal' },
  'tea': { status: 'halal', notes: 'Halal' },
  'coffee': { status: 'halal', notes: 'Halal' },
  'oats': { status: 'halal', notes: 'Halal' },
  'wheat': { status: 'halal', notes: 'Halal' },
  'flour': { status: 'halal', notes: 'Halal' },
  'sugar': { status: 'halal', notes: 'Halal' },
  'salt': { status: 'halal', notes: 'Halal' },
  'pepper': { status: 'halal', notes: 'Halal' },
  'cumin': { status: 'halal', notes: 'Halal' },
  'cinnamon': { status: 'halal', notes: 'Halal' },
  'turmeric': { status: 'halal', notes: 'Halal' },
  'garlic': { status: 'halal', notes: 'Halal' },
  'onion': { status: 'halal', notes: 'Halal' },
  'tomato': { status: 'halal', notes: 'Halal' },
  'potato': { status: 'halal', notes: 'Halal' },
  'carrot': { status: 'halal', notes: 'Halal' },
  'spinach': { status: 'halal', notes: 'Halal' },
  'lettuce': { status: 'halal', notes: 'Halal' },
  'cucumber': { status: 'halal', notes: 'Halal' },
  'banana': { status: 'halal', notes: 'Halal' },
  'apple': { status: 'halal', notes: 'Halal' },
  'orange': { status: 'halal', notes: 'Halal' },
  'grape': { status: 'halal', notes: 'Halal' },
  'mango': { status: 'halal', notes: 'Halal' },
  'pomegranate': { status: 'halal', notes: 'Halal' },
  
  // HARAM Foods
  'pork': { status: 'haram', notes: 'Absolutely forbidden in Islam' },
  'bacon': { status: 'haram', notes: 'Pork product - HARAM' },
  'ham': { status: 'haram', notes: 'Pork product - HARAM' },
  'sausage': { status: 'haram', notes: 'Usually contains pork' },
  'alcohol': { status: 'haram', notes: 'All alcohol is forbidden' },
  'wine': { status: 'haram', notes: 'Alcohol - HARAM' },
  'beer': { status: 'haram', notes: 'Alcohol - HARAM' },
  'vodka': { status: 'haram', notes: 'Alcohol - HARAM' },
  'whiskey': { status: 'haram', notes: 'Alcohol - HARAM' },
  'wine vinegar': { status: 'haram', notes: 'From alcohol - HARAM' },
  'gelatin': { status: 'haram', notes: 'Usually from pork' },
  'lard': { status: 'haram', notes: 'Pig fat - HARAM' },
  'carnivorous': { status: 'haram', notes: 'Animals that eat other animals' },
  'snake': { status: 'haram', notes: 'Reptiles are HARAM' },
  'scorpion': { status: 'haram', notes: 'Insects except locust are HARAM' },
  'dog': { status: 'haram', notes: 'Dogs are considered najis' },
  'cat': { status: 'haram', notes: 'Cats are considered najis' },
  
  // DOUBTFUL Foods
  'vanilla extract': { status: 'doubtful', notes: 'Check alcohol content' },
  'flavoring': { status: 'doubtful', notes: 'Check source' },
  'enzymes': { status: 'doubtful', notes: 'Check source' },
  'rennet': { status: 'doubtful', notes: 'Check if animal or microbial' },
  'wine sauce': { status: 'haram', notes: 'Contains alcohol - HARAM' },
  'cream': { status: 'doubtful', notes: 'Check source' },
  'butter': { status: 'doubtful', notes: 'Check source' },
  'yogurt': { status: 'doubtful', notes: 'Check if halal certified' },
}

export default function Home() {
  const [search, setSearch] = useState('')
  const [result, setResult] = useState<{ name: string; status: string; notes: string } | null>(null)
  const [recentSearches, setRecentSearches] = useState<string[]>([])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!search.trim()) return

    const searchLower = search.toLowerCase().trim()
    let found = foodDatabase[searchLower]
    
    // Try partial match
    if (!found) {
      const partialMatch = Object.keys(foodDatabase).find(key => 
        searchLower.includes(key) || key.includes(searchLower)
      )
      if (partialMatch) {
        found = foodDatabase[partialMatch]
      }
    }

    if (found) {
      setResult({ name: search, status: found.status, notes: found.notes })
      setRecentSearches(prev => {
        const newRecent = [search, ...prev.filter(s => s !== search)].slice(0, 5)
        return newRecent
      })
    } else {
      setResult({ name: search, status: 'unknown', notes: 'Not in our database yet' })
    }
    setSearch('')
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'halal': return 'bg-green-500'
      case 'haram': return 'bg-red-500'
      case 'doubtful': return 'bg-yellow-500'
      default: return 'bg-gray-500'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'halal': return <CheckCircle className="w-16 h-16 text-green-500" />
      case 'haram': return <XCircle className="w-16 h-16 text-red-500" />
      case 'doubtful': return <AlertTriangle className="w-16 h-16 text-yellow-500" />
      default: return <Info className="w-16 h-16 text-gray-500" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-600 rounded-xl flex items-center justify-center">
              <span className="text-2xl">🥗</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">HalalScan</h1>
              <p className="text-xs text-green-300">Check if food is Halal</p>
            </div>
          </div>
          <button className="text-white/70 hover:text-white">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="py-12 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Scan Your Food
        </h2>
        <p className="text-green-200 mb-8 max-w-md mx-auto">
          Enter a food name or ingredient to check if it's Halal, Haram, or Doubtful
        </p>

        {/* Search */}
        <form onSubmit={handleSearch} className="max-w-md mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search food or ingredient..."
              className="w-full bg-white/10 border border-white/20 rounded-full py-4 pl-12 pr-4 text-white placeholder-gray-400 focus:border-green-400 focus:outline-none backdrop-blur-md"
            />
          </div>
          <button
            type="submit"
            className="mt-4 w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white font-semibold py-3 rounded-full transition"
          >
            Check Status
          </button>
        </form>
      </section>

      {/* Result */}
      {result && (
        <section className="px-6 pb-12">
          <div className={`max-w-md mx-auto rounded-3xl p-8 text-center backdrop-blur-md ${
            result.status === 'halal' ? 'bg-green-500/20 border-green-500/30' :
            result.status === 'haram' ? 'bg-red-500/20 border-red-500/30' :
            result.status === 'doubtful' ? 'bg-yellow-500/20 border-yellow-500/30' :
            'bg-gray-500/20 border-gray-500/30'
          } border`}>
            <div className="flex justify-center mb-4">
              {getStatusIcon(result.status)}
            </div>
            <h3 className={`text-2xl font-bold mb-2 ${
              result.status === 'halal' ? 'text-green-400' :
              result.status === 'haram' ? 'text-red-400' :
              result.status === 'doubtful' ? 'text-yellow-400' :
              'text-gray-400'
            }`}>
              {result.status.toUpperCase()}
            </h3>
            <p className="text-white text-lg font-semibold mb-2">{result.name}</p>
            <p className="text-white/70">{result.notes}</p>
          </div>
        </section>
      )}

      {/* Quick Search Buttons */}
      <section className="px-6 pb-12">
        <div className="max-w-md mx-auto">
          <h3 className="text-white font-semibold mb-4 text-center">Quick Check</h3>
          <div className="flex flex-wrap justify-center gap-2">
            {['Chicken', 'Beef', 'Fish', 'Pork', 'Wine', 'Cheese', 'Eggs', 'Gelatin'].map(food => (
              <button
                key={food}
                onClick={() => {
                  setSearch(food)
                  const searchLower = food.toLowerCase()
                  const found = foodDatabase[searchLower]
                  if (found) {
                    setResult({ name: food, status: found.status, notes: found.notes })
                  } else {
                    setResult({ name: food, status: 'unknown', notes: 'Not in database' })
                  }
                }}
                className="bg-white/10 hover:bg-white/20 border border-white/10 text-white px-4 py-2 rounded-full text-sm transition"
              >
                {food}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="px-6 pb-12">
        <div className="max-w-2xl mx-auto bg-white/5 rounded-2xl p-6 border border-white/10">
          <h3 className="text-white font-semibold mb-4">About Halal Food</h3>
          <div className="space-y-4 text-green-100 text-sm">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
              <p><strong className="text-green-400">Halal</strong> - Permissible for Muslims to consume</p>
            </div>
            <div className="flex items-start gap-3">
              <XCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
              <p><strong className="text-red-400">Haram</strong> - Forbidden for Muslims</p>
            </div>
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
              <p><strong className="text-yellow-400">Doubtful</strong> - Requires further research</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-6 text-center">
        <p className="text-white/50 text-sm">
          © 2026 HalalScan - Helping Muslims eat halal
        </p>
      </footer>
    </div>
  )
}
