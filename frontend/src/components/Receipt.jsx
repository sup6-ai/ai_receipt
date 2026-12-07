import React from 'react';
import { Table } from './Dashboard';

export default function Receipt({ data }) {
  return (
    <>
      <section className="panel">
        <h2>Trace-level consumption</h2>
        <p>
          A trace groups related inference spans where the runtime shares a trace ID.
          A trace is not a verified successful business task.
        </p>
        <Table rows={data?.tasks} cols={['trace', 'calls', 'tokens', 'estimated_usd', 'failed']} />
      </section>

      <section className="panel">
        <h2>Latest receipts</h2>
        <p>Most recent 200 events in the selected scope. Raw prompts and tool results are not displayed.</p>
        <Table
          rows={data?.events?.filter((event) => event.kind === 'inference')}
          cols={['at', 'member', 'model', 'input_tokens', 'output_tokens', 'cached_tokens', 'duration_ms', 'estimated_usd', 'failed']}
        />
      </section>
    </>
  );
}
