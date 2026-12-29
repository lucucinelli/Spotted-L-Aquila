import { LightBulbIcon } from '@heroicons/react/24/outline'
import DashboardCounter from './DashboardCounter';
import { ALL_CATEGORY, ACADEMIC_CATEGORY, COMMUNITY_CATEGORY } from '../config/postCategories';

function Dashboard({ postsCount, academicCount, communityCount }) {

  // richiedere queste statistiche al backen, d per poter generare dinamicamente le counters
  const counters = [
              { label: ALL_CATEGORY.label , value: postsCount },
              { label: ACADEMIC_CATEGORY.label , value: academicCount },
              { label: COMMUNITY_CATEGORY.label , value: communityCount },
            ];
  const renderedCounters = counters.map(({ label, value }) => (
    <DashboardCounter key={label} title={label} count={value} />
  ))
  return (
      <section className="rounded-3xl border border-white/80 bg-white/35 p-5 text-center shadow-[0_12px_40px_rgba(30,41,59,0.08)] backdrop-blur-2xl sm:p-8">
        <div className="flex flex-col items-center gap-6">
          <div className="max-w-3xl">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/65 px-3 py-1 text-xs font-semibold text-indigo-700 shadow-sm backdrop-blur">
              <LightBulbIcon className="h-4 w-4" aria-hidden="true" />
              Spotted L'Aquila
            </span>
            <h1 className="m-0! text-3xl font-bold tracking-tight text-slate-950! sm:text-4xl">
              La vita universitaria, tutta in un posto.
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-700 sm:text-base">
              Scopri iniziative, incontri e storie della community. Partecipa
              a quello che succede intorno a te.
            </p>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {renderedCounters}
        </div>
      </section>
    )
}

export default Dashboard