import { SparklesIcon } from '@heroicons/react/24/outline'

function Dashboard({ postsCount, academicCount, communityCount }) {

    return (
        <section className="rounded-3xl border border-white/80 bg-white/35 p-5 text-center shadow-[0_12px_40px_rgba(30,41,59,0.08)] backdrop-blur-2xl sm:p-8">
          <div className="flex flex-col items-center gap-6">
            <div className="max-w-3xl">
              <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/65 px-3 py-1 text-xs font-semibold text-indigo-700 shadow-sm backdrop-blur">
                <SparklesIcon className="h-4 w-4" aria-hidden="true" />
                Spotted L'Aquila
              </span>
              <h1 className="!m-0 text-3xl font-bold tracking-tight !text-slate-950 sm:text-4xl">
                La vita universitaria, tutta in un posto.
              </h1>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-700 sm:text-base">
                Scopri iniziative, incontri e storie della community. Partecipa
                a quello che succede intorno a te.
              </p>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { label: 'Post nella community', value: postsCount },
              { label: 'Academic Life', value: academicCount },
              { label: 'Community', value: communityCount },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="rounded-2xl border border-white/75 bg-white/35 px-4 py-3 text-center shadow-sm backdrop-blur-2xl"
              >
                <p className="text-2xl font-bold text-slate-900">{value}</p>
                <p className="mt-0.5 text-xs font-medium text-slate-600">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </section>
    )
}

export default Dashboard