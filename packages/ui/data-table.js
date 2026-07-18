// HTM UI/data-table — small, dependency-free table with filtering, sorting, and pagination.
import { html } from "htm/preact";
import { useMemo, useState } from "preact/hooks";
import { cn } from "./lib/utils.js";

function defaultFilter(row, query, columns) {
  const normalized = query.toLocaleLowerCase();
  return columns.some((column) => String(row[column.key] ?? "").toLocaleLowerCase().includes(normalized));
}

function compareValues(left, right) {
  if (left == null) return 1;
  if (right == null) return -1;
  if (typeof left === "number" && typeof right === "number") return left - right;
  return String(left).localeCompare(String(right), undefined, { numeric: true, sensitivity: "base" });
}

export function DataTable({ columns = [], data = [], pageSize = 5, filterPlaceholder = "Filter...", filterFn = defaultFilter, emptyMessage = "No results.", className = "", ...props }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState(null);
  const [page, setPage] = useState(0);
  const filteredRows = useMemo(() => query ? data.filter((row) => filterFn(row, query, columns)) : data, [columns, data, filterFn, query]);
  const sortedRows = useMemo(() => {
    if (!sort) return filteredRows;
    const rows = [...filteredRows];
    rows.sort((a, b) => compareValues(a[sort.key], b[sort.key]) * (sort.direction === "asc" ? 1 : -1));
    return rows;
  }, [filteredRows, sort]);
  const pageCount = Math.max(1, Math.ceil(sortedRows.length / pageSize));
  const safePage = Math.min(page, pageCount - 1);
  const pageRows = sortedRows.slice(safePage * pageSize, safePage * pageSize + pageSize);
  const setFilter = (event) => {
    setQuery(event.currentTarget.value);
    setPage(0);
  };
  const toggleSort = (key) => {
    setSort((current) => current?.key === key && current.direction === "asc" ? { key, direction: "desc" } : { key, direction: "asc" });
    setPage(0);
  };
  return html`
    <div data-slot="data-table" class=${cn("w-full space-y-3", className)} ...${props}>
      <input
        data-slot="data-table-filter"
        type="search"
        value=${query}
        onInput=${setFilter}
        placeholder=${filterPlaceholder}
        class="flex h-9 w-full max-w-sm rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50"
      />
      <div class="overflow-hidden rounded-md border">
        <table class="w-full caption-bottom text-sm">
          <thead class="[&_tr]:border-b">
            <tr class="border-b">
              ${columns.map((column) => html`
                <th key=${column.key} class=${cn("h-10 px-2 text-left align-middle font-medium text-muted-foreground", column.className)}>
                  ${column.sortable === false ? column.header : html`
                    <button type="button" class="inline-flex items-center gap-1 rounded px-1 py-0.5 hover:bg-muted" onClick=${() => toggleSort(column.key)}>
                      ${column.header}
                      <iconify-icon icon=${sort?.key === column.key ? (sort.direction === "asc" ? "lucide:arrow-up" : "lucide:arrow-down") : "lucide:chevrons-up-down"} width="13"></iconify-icon>
                    </button>
                  `}
                </th>
              `)}
            </tr>
          </thead>
          <tbody>
            ${pageRows.length ? pageRows.map((row, rowIndex) => html`
              <tr key=${row.id ?? rowIndex} class="border-b transition-colors last:border-0 hover:bg-muted/50">
                ${columns.map((column) => html`<td key=${column.key} class=${cn("p-2 align-middle", column.cellClassName)}>${column.cell ? column.cell(row[column.key], row) : row[column.key]}</td>`)}
              </tr>
            `) : html`<tr><td colspan=${columns.length} class="h-24 text-center text-muted-foreground">${emptyMessage}</td></tr>`}
          </tbody>
        </table>
      </div>
      <div class="flex items-center justify-between gap-3 text-sm text-muted-foreground">
        <span>${sortedRows.length} row${sortedRows.length === 1 ? "" : "s"}</span>
        <div class="flex items-center gap-2">
          <span>Page ${safePage + 1} of ${pageCount}</span>
          <button type="button" class="inline-flex h-8 items-center rounded-md border px-3 text-foreground disabled:opacity-50" disabled=${safePage === 0} onClick=${() => setPage(safePage - 1)}>Previous</button>
          <button type="button" class="inline-flex h-8 items-center rounded-md border px-3 text-foreground disabled:opacity-50" disabled=${safePage >= pageCount - 1} onClick=${() => setPage(safePage + 1)}>Next</button>
        </div>
      </div>
    </div>
  `;
}
