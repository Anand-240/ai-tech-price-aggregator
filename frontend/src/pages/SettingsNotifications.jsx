import { useEffect, useState } from 'react'
import { getSetting, setSetting } from '../lib/settings'
import { getUser } from '../lib/auth'
import Toggle from '../components/Toggle'
import Badge from '../components/Badge'
import { Card, Title, Purple } from '../components/Section'

export default function SettingsNotifications(){
  const user = getUser()
  const [priceAlerts, setPriceAlerts] = useState(getSetting('notif_priceAlerts', true))
  const [newSignin, setNewSignin] = useState(getSetting('notif_newSignin', false))
  const [prodUpdates, setProdUpdates] = useState(getSetting('notif_productUpdates', true))
  const [betaPrograms, setBetaPrograms] = useState(getSetting('notif_betaPrograms', false))
  const [quietFrom, setQuietFrom] = useState(getSetting('notif_quietFrom', '10:00 PM'))
  const [quietTo, setQuietTo] = useState(getSetting('notif_quietTo', '7:00 AM'))
  const [quietDays, setQuietDays] = useState(getSetting('notif_quietDays', 'Mon – Fri'))
  const [quietExcept, setQuietExcept] = useState(getSetting('notif_quietExcept', 'Critical security'))

  useEffect(()=>{ setSetting('notif_priceAlerts', priceAlerts) }, [priceAlerts])
  useEffect(()=>{ setSetting('notif_newSignin', newSignin) }, [newSignin])
  useEffect(()=>{ setSetting('notif_productUpdates', prodUpdates) }, [prodUpdates])
  useEffect(()=>{ setSetting('notif_betaPrograms', betaPrograms) }, [betaPrograms])
  useEffect(()=>{ setSetting('notif_quietFrom', quietFrom) }, [quietFrom])
  useEffect(()=>{ setSetting('notif_quietTo', quietTo) }, [quietTo])
  useEffect(()=>{ setSetting('notif_quietDays', quietDays) }, [quietDays])
  useEffect(()=>{ setSetting('notif_quietExcept', quietExcept) }, [quietExcept])
  return (
    <>
      <Card>
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold">Settings</h2>
          <Badge color="outline">Notifications</Badge>
          <div className="ml-auto text-sm text-slate-400">Back to settings</div>
        </div>
      </Card>

      <Card className="space-y-6">
        <Title>Notification preferences</Title>
        <Purple className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium">Price alerts</div>
              <div className="text-xs text-white/70">Instant alerts when tracked items drop in price</div>
            </div>
            <Toggle checked={priceAlerts} onChange={setPriceAlerts} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center justify-between bg-black/20 rounded-xl px-3 py-2">
              <div>Email</div>
              <Badge color="outline" className="bg-black/50">{user?.email || '—'}</Badge>
            </div>
            <div className="flex items-center justify-between bg-black/20 rounded-xl px-3 py-2">
              <div>Mobile push</div>
              <Badge color="outline" className="bg-black/50">Requires app installed</Badge>
            </div>
          </div>
        </Purple>

        <div className="grid md:grid-cols-2 gap-4">
          <Card>
            <div className="font-medium mb-2">Deal digests</div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs">Frequency</div>
                <div className="input mt-1">Daily</div>
              </div>
              <div>
                <div className="text-xs">Time window</div>
                <div className="input mt-1">8:00 AM – 10:00 AM</div>
              </div>
              <div>
                <div className="text-xs">Categories</div>
                <div className="input mt-1">Laptops, GPUs, Accessories</div>
              </div>
              <div>
                <div className="text-xs">Sources</div>
                <div className="input mt-1">Top vendors + Coupons</div>
              </div>
            </div>
          </Card>
          <Card>
            <div className="font-medium mb-2">Security & account</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center justify-between bg-slate-900/40 rounded-xl px-3 py-2 border border-slate-800">
                <div>Critical alerts</div>
                <Badge color="outline" className="bg-black/50 text-emerald-400 border-emerald-700">Required</Badge>
              </div>
              <div className="flex items-center justify-between bg-slate-900/40 rounded-xl px-3 py-2 border border-slate-800">
                <div>New sign-in</div>
                <Toggle checked={newSignin} onChange={setNewSignin} />
              </div>
            </div>
          </Card>
        </div>

        <Card>
          <div className="font-medium mb-2">Email preferences</div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center justify-between bg-slate-900/40 rounded-xl px-3 py-2 border border-slate-800">
              <div>Product updates</div>
              <Toggle checked={prodUpdates} onChange={setProdUpdates} />
            </div>
            <div className="flex items-center justify-between bg-slate-900/40 rounded-xl px-3 py-2 border border-slate-800">
              <div>Beta programs</div>
              <Toggle checked={betaPrograms} onChange={setBetaPrograms} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="font-medium mb-2">Quiet hours</div>
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <div className="text-xs">From</div>
              <input className="input mt-1" value={quietFrom} onChange={e=>setQuietFrom(e.target.value)} />
            </div>
            <div>
              <div className="text-xs">To</div>
              <input className="input mt-1" value={quietTo} onChange={e=>setQuietTo(e.target.value)} />
            </div>
            <div>
              <div className="text-xs">Days</div>
              <input className="input mt-1" value={quietDays} onChange={e=>setQuietDays(e.target.value)} />
            </div>
            <div>
              <div className="text-xs">Exceptions</div>
              <input className="input mt-1" value={quietExcept} onChange={e=>setQuietExcept(e.target.value)} />
            </div>
          </div>
        </Card>

        <div className="flex items-center justify-end gap-2">
          <button className="btn-ghost">Discard</button>
          <button className="btn-primary">Save changes</button>
        </div>
      </Card>
    </>
  )
}
