import { useEffect, useState } from 'react'
import { getSetting, setSetting } from '../lib/settings'
import Toggle from '../components/Toggle'
import Badge from '../components/Badge'
import { Card, Title, Purple } from '../components/Section'

export default function SettingsPrivacy(){
  const [searchHistory, setSearchHistory] = useState(getSetting('privacy_searchHistory', true))
  const [aiTraining, setAiTraining] = useState(getSetting('privacy_aiTraining', false))
  const [locationDeals, setLocationDeals] = useState(getSetting('privacy_locationDeals', true))

  useEffect(()=>{ setSetting('privacy_searchHistory', searchHistory) }, [searchHistory])
  useEffect(()=>{ setSetting('privacy_aiTraining', aiTraining) }, [aiTraining])
  useEffect(()=>{ setSetting('privacy_locationDeals', locationDeals) }, [locationDeals])
  return (
    <>
      <Card>
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold">Settings</h2>
          <Badge color="outline">Privacy</Badge>
          <div className="ml-auto text-sm text-slate-400">Back to settings</div>
        </div>
      </Card>

      <Card className="space-y-4">
        <Title>Data controls</Title>
        <div className="grid md:grid-cols-2 gap-4">
          <Purple className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Search history</div>
                <div className="text-xs text-white/70">Save product searches to improve suggestions</div>
              </div>
              <Toggle checked={searchHistory} onChange={setSearchHistory} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">AI training</div>
                <div className="text-xs text-white/70">Allow anonymized usage to train models</div>
              </div>
              <Toggle checked={aiTraining} onChange={setAiTraining} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Location-based deals</div>
                <div className="text-xs text-white/70">Use region to surface nearby prices</div>
              </div>
              <Toggle checked={locationDeals} onChange={setLocationDeals} />
            </div>
          </Purple>
          <Purple className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Data retention</div>
                <div className="text-xs text-white/70">Choose how long we keep your data</div>
              </div>
              <Badge color="outline" className="bg-black/50">12 months</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Sensitive categories</div>
                <div className="text-xs text-white/70">Exclude from personalization</div>
              </div>
              <Badge color="outline" className="bg-black/50">Exclude all</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Ad personalization</div>
                <div className="text-xs text-white/70">Limit marketing uses of your data</div>
              </div>
              <Toggle />
            </div>
          </Purple>
        </div>
      </Card>

      <Card className="space-y-4">
        <Title>Download or delete your data</Title>
        <div className="grid md:grid-cols-2 gap-4">
          <section className="card bg-slate-900/40 border-slate-800 p-4">
            <div className="font-medium">Request export</div>
            <div className="text-xs text-slate-400">JSON and CSV, sent via email</div>
            <button className="btn-ghost mt-3">Generate export</button>
          </section>
          <section className="card bg-slate-900/40 border-slate-800 p-4">
            <div className="font-medium">Delete account data</div>
            <div className="text-xs text-slate-400">Irreversible after 30 days grace</div>
            <button className="btn bg-rose-600 hover:bg-rose-700 text-white mt-3">Start deletion</button>
          </section>
        </div>
      </Card>

      <div className="flex items-center justify-end gap-2">
        <button className="btn-ghost">Discard</button>
        <button className="btn-primary">Save changes</button>
      </div>
    </>
  )
}
