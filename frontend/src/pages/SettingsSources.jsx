import Toggle from '../components/Toggle'
import Badge from '../components/Badge'
import { Card, Title, Purple } from '../components/Section'

export default function SettingsSources(){
  return (
    <>
      <Card>
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold">Settings</h2>
          <Badge color="outline">Price Sources</Badge>
          <div className="ml-auto text-sm text-slate-400">Back to settings</div>
        </div>
      </Card>

      <Card className="space-y-4">
        <Title>Connected price sources</Title>
        <div className="flex gap-2">
          <button className="btn-ghost">Add source</button>
          <button className="btn-ghost">Reorder priority</button>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <Purple className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Major retailers</div>
                <div className="text-xs text-white/70">Amazon, Best Buy, Walmart, Target</div>
              </div>
              <Toggle checked />
            </div>
            {['Amazon','Best Buy','Walmart','Target'].map((s,i)=> (
              <div className="flex items-center justify-between bg-black/20 rounded-xl px-3 py-2" key={s}>
                <div>{s}</div>
                <div className="flex items-center gap-2">
                  <Badge color="outline">Priority {i+1}</Badge>
                  <Toggle />
                </div>
              </div>
            ))}
          </Purple>
          <Purple className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Specialty & components</div>
                <div className="text-xs text-white/70">Newegg, Micro Center, B&H</div>
              </div>
              <Toggle />
            </div>
            {['Newegg','Micro Center','B&H'].map((s,i)=> (
              <div className="flex items-center justify-between bg-black/20 rounded-xl px-3 py-2" key={s}>
                <div>{s}</div>
                <div className="flex items-center gap-2">
                  <Badge color="outline">Priority {i+1}</Badge>
                  <Toggle />
                </div>
              </div>
            ))}
          </Purple>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <div className="font-semibold mb-2">Source filters</div>
          <div className="text-xs text-slate-400">Fine-tune which offers are eligible in results.</div>
          <div className="mt-4 space-y-2">
            <div className="input">New only</div>
            <div className="input">At least 4 stars</div>
            <div className="input">Exclude third-party</div>
          </div>
        </Card>
        <Card>
          <div className="font-semibold mb-2">Coupons & cashback</div>
          <Purple className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Auto-apply coupons</div>
                <div className="text-xs text-white/70">Use verified public coupons</div>
              </div>
              <Toggle checked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Cashback portals</div>
                <div className="text-xs text-white/70">Rakuten, Capital One Shopping, Honey</div>
              </div>
              <Toggle />
            </div>
          </Purple>
        </Card>
      </div>

      <div className="flex items-center justify-end gap-2 mt-2">
        <button className="btn-ghost">Discard</button>
        <button className="btn-primary">Save changes</button>
      </div>
    </>
  )
}
