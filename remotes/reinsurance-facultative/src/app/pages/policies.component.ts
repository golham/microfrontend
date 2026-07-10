import { Component, inject } from '@angular/core';
import { SHELL_BRIDGE } from '../tokens';

@Component({
  selector: 'app-policies',
  template: `
    <section class="p-4">
      <h1 class="text-xl font-semibold mb-4">Facultative Policies</h1>
      <p class="text-gray-600">Reinsurance facultative module (Angular 21 remote).</p>
      <p class="mt-2 text-sm">Locale: {{ bridge.getLocale() }} | Theme: {{ bridge.getTheme() }}</p>
    </section>
  `,
})
export class PoliciesComponent {
  protected bridge = inject(SHELL_BRIDGE);
}
