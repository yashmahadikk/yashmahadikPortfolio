const sampleRows = [
  { row: "2", email: "alex.lee@sample.test", state: "Matched to existing profile", result: "Imported; excluded from future purchase" },
  { row: "3", email: "jamie.park@sample.test", state: "Valid; no profile match", result: "Imported as an unmatched record" },
  { row: "4", email: "not-an-email", state: "Invalid email format", result: "Needs correction" },
  { row: "5", email: "alex.lee@sample.test", state: "Duplicate row", result: "Skipped or resolved by import rule" },
]

export function CsvImportExample() {
  return (
    <section aria-labelledby="csv-example-heading" className="border-y border-border py-8">
      <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Synthetic example · no file upload occurs</p>
      <h3 id="csv-example-heading" className="mt-2 font-serif text-2xl text-foreground">A reviewable import result</h3>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">The sample rows show why “uploaded” is not the same as “usable.” Matching, validation, duplicate handling, and downstream ownership are separate outcomes.</p>
      <div className="mt-5 overflow-x-auto border border-border">
        <table className="w-full min-w-[620px] text-left text-sm">
          <caption className="sr-only">Invented CSV import rows and illustrative processing states</caption>
          <thead className="bg-muted text-foreground"><tr><th scope="col" className="p-3">CSV row</th><th scope="col" className="p-3">Mapped email</th><th scope="col" className="p-3">Review state</th><th scope="col" className="p-3">Possible next step</th></tr></thead>
          <tbody className="divide-y divide-border">
            {sampleRows.map((row) => <tr key={row.row}><th scope="row" className="p-3 font-mono font-normal">{row.row}</th><td className="p-3 font-mono">{row.email}</td><td className="p-3">{row.state}</td><td className="p-3">{row.result}</td></tr>)}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">All addresses use the reserved <code>.test</code> domain. The table demonstrates state distinctions; it does not document current production file limits or exact handling rules.</p>
    </section>
  )
}
