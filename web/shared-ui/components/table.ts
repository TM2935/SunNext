import { Component, input } from '@angular/core';

export interface TableColumn { key: string; label: string; }

@Component({
  selector: 'sn-table',
  template: `<div><table>
    <thead><tr>@for (c of columns(); track c.key) { <th>{{ c.label }}</th> }</tr></thead>
    <tbody>
      @for (row of rows(); track $index) {
        <tr>@for (c of columns(); track c.key) { <td>{{ row[c.key] }}</td> }</tr>
      } @empty { <tr><td [attr.colspan]="columns().length">No records yet.</td></tr> }
    </tbody></table></div>`,
  styles: `div{overflow-x:auto} table{width:100%;border-collapse:collapse}
    th,td{text-align:left;padding:.6rem;border-bottom:1px solid var(--line)}`,
})
export class TableComponent {
  columns = input.required<TableColumn[]>();
  rows = input<Record<string, unknown>[]>([]);
}
