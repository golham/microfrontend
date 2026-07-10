import"./virtualExposes-DenPEMIC.js";import"../remoteEntry.js";import"./preload-helper-uXat0MnT.js";function l(n,e){const o=e.getPermissions(),i=o.includes("reinsurance.facultative.read")||o.includes("*"),t=e.getLocale(),s=t==="fa"?"بیمه‌نامه‌های فاکولتیو":"Facultative Policies",c=t==="fa"?"دسترسی مجاز نیست":"Access denied";return n.innerHTML=i?`<section style="padding:1rem">
        <h1 style="font-size:1.25rem;font-weight:600;margin-bottom:0.5rem">${s}</h1>
        <p style="color:#64748b">Reinsurance facultative — Angular 21 remote POC</p>
        <p style="margin-top:0.5rem;font-size:0.875rem">Locale: ${t} | Theme: ${e.getTheme()}</p>
      </section>`:`<p style="padding:1rem;color:#dc2626">${c}</p>`,()=>{n.innerHTML=""}}export{l as default};
