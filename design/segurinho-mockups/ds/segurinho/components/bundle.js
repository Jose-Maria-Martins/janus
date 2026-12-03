/* @ds-bundle: {"format":4,"namespace":"Segurinho","components":[{"name":"Button"},{"name":"Badge"},{"name":"TextField"},{"name":"HeadsUp"},{"name":"PolicyCard"},{"name":"PillarCard"},{"name":"Logo"},{"name":"AppIcon"},{"name":"AppHeader"},{"name":"TaglineCard"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;
  var IMG = {
    wrap: "data:image/png;base64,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",
    pill: "data:image/png;base64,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",
    pillReversed: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADoAAAA7CAYAAAAq55mNAAAAAXNSR0IArs4c6QAAA0NJREFUaIHtms2L1VUYxz+PeufFxjs2jpRvjEIliSjpYNIisMIUF67ctHChf0Cta9kmQcQXggghChRKiahogsbAhZTNoJCgsxSlxKQXRx29M818XfgzxxlkznPm/H530fnAhXvh+5zzfO9zz/mdlwuZTCaTyWQyM2DNTmAqktqBDUAv8BywAlgI/AEcN7OvYtqt1KikDqCzSLwTWAWsA9YCPcCzwKIZmvnEzPZ4+y7NqKQuYHtRnYcV6kjU/CEzeydRW3FI6pF0RNJtlcuaZhnskHS0ZHOTOezJb14ik73AyWKcVcUmj3jObHuTtAsYqNgkwPMe8awmI0nrgbNA62zaiWTCzOaGiqONSuoGfgWWxLaRgFYzGw0Rzuane6TJJl1EVVTSamAofTpuSq/oB5FxqZkIFborKqkHuOxOqQTMLDj/mOfo1oiYJ3J3FD7tH2Ho6jg7N7eyZX1LcKyk+WY2EqKNMfqaR9w32OD7wVHWrZrH7tfbqU3psW+gwYEvH+T6w7kGPx9cxIL24EK1AEFGY8botlDhjZsTvP3RLfoGG+w7cYefhsamab795d5/78fG4fSFoLnlIUtDhS6jklYWW6wg+s+PTvncmKZ55unHn/mLO10pBa/GvBXtconrjzf/VFvyXeHyUKHXaHA1KyI4n6Yb3d77aJncXTc2vVDzhC8IFXpnXZfRV16sUZv7YJIBeHPj9LX/q2trfPHuQi5d+Zc3Xmoh/MkIgFzq4Fal3d7d8e9/juvYj3d14fJYGZvv90Jz91Z02PvlLOmaw1tb2rxhofwVKvSO0Zv+XErlt1Ch1+g//lxK5VKo0DX0JbUBd1IcwSRg2Mw6Q8WuhM3sHnAxKq30nPKIYyozEBFTBl97xDFG+yNiUjNcHK8G4zZqZseBv71xifnYzG57AmInlaORcSm4DrzvDYo9HFtWTO3Ba82E7DCz7yrrTdKuMtZ0M7CvMoNTzFZ5qfRhU0wWRk3S/pINDkva2zSTk5G0V9JICSa/kRR8ilAJkrqL6qYw/LmkzSnzS36IU1w+7Siu818uXjNxCzgD9AGfmVnyzUMlf9aQVAfqxR806pOuGUeAq2Z2rYo8MplMJpPJZDL/K+4DLEEE1je/DegAAAAASUVORK5CYII=",
    bell: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAbCAYAAABm409WAAABhklEQVR4nGNgIAKoJL2qUk1+/R+EVZJfbSdGD9FAMfm9PNCCHTALVJNe3VdJemtJscFKCe90VZJe7wPif3DDkbBK8uubSilvgshzdco7PaBL32AzGMWSpNd/VBLfxJDo8leqQNd9IGQ4MlZOeRVOtAUo4U00fvVaPPY/N2HDE9+6k244HHcTtADokrXkWgD0+XPCFiS9vkGBD/6rJ73mJRD+2JMk0ZGd/M4at+lp/1kpMRxsQdIrT9yuT3xtRLEFya9LcFuQ/DqFUguAZizGE/6vplBqATAVXsRuePRbPqAFLyn2ATCRqKS8tcCwQDXpzUTKXQ8PpisMDP8ZEYanvNEEFVrUsgBqSSGS619doKbhkKB69Q1Uj0AsoLLhSPFRAE2er27TwAffVVLfaoMtkEr7zwXMZPZKSW9cqIWl4z4J48wPdAWiWa94cAWDUsorL6pYAizCt2BYkPT6Cchyqlggk/xRCGjgbqQ0/kA14ZUBVQxHBqpJH5SAKc6QoeE/E9UNpwQAAOKJZ/ykQrbVAAAAAElFTkSuQmCC",
    chat: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB0AAAAbCAYAAACAyoQSAAAB7UlEQVR4nO2VTShFQRTHr49EYmGj5JXn3teTDaUsJVlQsntRUu/OPMqSlIV8FWspdkpSPnasbNiTKDsKPTvOzPOxEmGckced+3gf3p2yMHW6c5t7z2/+/zn3XMP4q8NPWDBA2JhF2bpF2AFebzDucH6IsYHzcT+5rcsaVBsSBZhwAhOeBigTaQWB8wDl05UhUZQx0IywBovCWdqwb+HQlD6QsmFU+PproCOk7SmB+NCgFzAFTPhMMoXdXgPjYRLWl0gMiTxUGdUFtQhcy8JUbbX5gC7g1/nyERVK2K5uKMa+u4Ci6q7Yi0mg3eqJlcrzUF4msOQjrEIG2rasnJ3N+oOElZg2b8H7JzUnXClQ7DaPrjOA+Jr80BWozTocDnU616rCovAzJ4ULt1rDEDmG44Fjt1I/5Y3fVTWCFo1mkS9DqlaURqDrPV8Y6hOVsqjb3hX9hQTb7kIa0l5INtgKtJLel8mD1gbEXmxMityE/iCrVZ+1vDcB6LB5y3uVfO5H4EdBHXls61JSoGnHfKj02RM7sdcmtfRLJSxkr4ydoFtT5b2iOCWwmvDWH37cOyYFy6SxNtz9PCbdw6SXOH/AtZi8x1g1bRitCvOalCDnkDtUqw2uZB/NKEmmA6FrqGAT1c7Kfir/r1qB/0PneAP5M1CrIxvF7QAAAABJRU5ErkJggg==",
    piggy: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB8AAAAbCAYAAACEP1QvAAAB9klEQVR4nN2WPUjDQBSAU9FB0EGkINpa2yQ6ODh3c3ARN6WLYLF3raCCkwguUoS62FGss5ubujuIdhFcHFzEQUHBexdbVIQKEl8aSmiT9PdKwQdvyb277/3du0hSA+InMKxSuEfVbUrYlS+i9zZyXkOiELhwBFt61B5wQpusAdYVCr/Sit4jHC4THq0FLzpAtLBwuBLXfEb0EwT6a9l611gfOrKPZbo1siETyLQEH4l+DCqURVTKtxTCU26KoAQ232NFOY6bgiqxT69C2AHqdz1pd1KjZO6EpN4VivN59HAnSHJTpc8hCnMqZdAs1LqG+ZAzeFrvRui51TAsa3yWCZttGWql/VSSdI89rQTSlodQUGJ8dWyZDeGGd1FwMyi+boPjwqu5CGelCYWNtS0SbCoDo6yBeD5owQm82OB4RZqvL9yYtwIuXdYLckzzm2mncCg0whjbMM/lS242IcJnivDRxfwANtmduNrCs9E3GP1DTXhRcB6rRFvAAbGLm/bE17sa3HYDWLZjcJnCZsfgQZoLtBWegHFXeDF6rL+wJqTwZD081eZ8uQOZlsGEsbLBUr/oHtz81hrcYazWK8a9taeRXTuqg63xvguFu9vylFB45V8J6k8VR5N2eJ0N5nJguryGcOJuq4XR2S/LHl8y/PdrGv5v5Q9tQGnPrpcjgwAAAABJRU5ErkJggg==",
    bolt: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAbCAYAAABm409WAAABqElEQVR4nK2VPUvEQBCG4wdWfoBop02yURAtLGy0sRBBtLGIjc3dLqS4XyAoaOMvsPIPpLGytZJD1FKwuc5Gm90khyLCgV6cCYneXXLJ7SYDU+4z787MvqtpirFkBWOE8iuTiQCTUHGrykrEHHufJow/xPCowHUpcINxYlL+0gnHNKi7Xxxe9dZBabMXblLxqmnBUCE49PsAQK0EPEx+UlA5Pwbl7VQ4FF2wP2bUyFYwAgAnXfVfAUeJvUjFBADqmXAcLsxFGg6H5kFZIw8O2/QkDdcr/goMlOfCQ/XCllNO+Q6o+hwEDkP/NqtiT6fuVmcazN/AV56EM3+5/xrKJXTgWTsLhrsKEOptlwGPc7bGxxO3AH+5IEz8FL+Bey43eCZ2BwKDOMLcmhQcA6zgZoC+f6EQaTi6Z1+b+IdzaO+qNDxUT8VljlU08GEqwcmhN4lXzyhQR0tRgocFqHuUodxBM1SG40MByFvKC25DnqqDY/WMWymqW/jxFIZHBe56lDeVrDk1NoPRrtWETx7XtRx4FNCOx2jH79W/xIzQbX9Kr7hrpYPLjl9wQVUhfWUigQAAAABJRU5ErkJggg=="
  };
  function cx() {
    return Array.prototype.filter.call(arguments, Boolean).join(" ");
  }
  function omit(o, keys) {
    var r = {};
    for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k) && keys.indexOf(k) < 0) r[k] = o[k];
    return r;
  }

  function Button(p) {
    var variant = p.variant || "primary", size = p.size || "md";
    var rest = omit(p, ["variant", "size", "className", "children", "icon"]);
    return h("button", Object.assign({ type: "button" }, rest, {
      className: cx("sg-btn", "sg-btn-" + variant, size === "sm" && "sg-btn-sm", p.className)
    }), p.icon ? h("img", { className: "sg-btn-icon", src: IMG[p.icon], alt: "" }) : null, p.children);
  }

  function Badge(p) {
    var tone = p.tone || "neutral";
    return h("span", { className: cx("sg-badge", "sg-badge-" + tone, p.className) }, p.children);
  }

  function TextField(p) {
    var id = p.id || "sg-field-" + String(p.label || "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    var rest = omit(p, ["label", "hint", "error", "id", "className"]);
    var describedBy = p.error ? id + "-error" : p.hint ? id + "-hint" : undefined;
    return h("div", { className: cx("sg-field", p.error && "sg-field-error", p.className) },
      h("label", { className: "sg-field-label", htmlFor: id }, p.label),
      h("input", Object.assign({ className: "sg-input", id: id, "aria-invalid": p.error ? "true" : undefined, "aria-describedby": describedBy }, rest)),
      p.error ? h("p", { className: "sg-field-msg sg-field-msg-error", id: id + "-error" }, p.error)
        : p.hint ? h("p", { className: "sg-field-msg", id: id + "-hint" }, p.hint) : null);
  }

  function HeadsUp(p) {
    return h("section", { className: cx("sg-headsup", p.className), role: "status" },
      h("img", { className: "sg-headsup-icon", src: IMG[p.icon || "bell"], alt: "" }),
      h("div", { className: "sg-headsup-body" },
        h("p", { className: "sg-headsup-title" }, p.title),
        p.children ? h("p", { className: "sg-headsup-text" }, p.children) : null),
      p.action ? h(Button, { size: "sm", onClick: p.onAction }, p.action) : null);
  }

  var STATUS = {
    covered: { tone: "covered", pt: "Coberto", en: "Covered" },
    renewing: { tone: "info", pt: "Renova em breve", en: "Renews soon" },
    double: { tone: "danger", pt: "Cobertura dupla", en: "Double cover" },
    gap: { tone: "danger", pt: "Não coberto", en: "Not covered" }
  };
  function PolicyCard(p) {
    var s = STATUS[p.status || "covered"], en = p.lang === "en";
    return h("article", { className: cx("sg-policy", p.className) },
      h("header", { className: "sg-policy-head" },
        h("div", null,
          h("p", { className: "sg-policy-insurer" }, p.insurer),
          h("h3", { className: "sg-policy-product" }, p.product)),
        h(Badge, { tone: s.tone }, en ? s.en : s.pt)),
      h("p", { className: "sg-policy-price" }, p.price, p.period ? h("span", null, " / " + p.period) : null),
      p.renews ? h("p", { className: "sg-policy-meta" }, (en ? "Renews " : "Renova a ") + p.renews) : null,
      p.clause ? h("p", { className: "sg-policy-clause" }, p.clause) : null,
      p.children);
  }

  function PillarCard(p) {
    return h("article", { className: cx("sg-pillar", p.className) },
      h("img", { className: "sg-pillar-icon", src: IMG[p.icon || "bell"], alt: "" }),
      h("h3", { className: "sg-pillar-title" }, p.title),
      h("p", { className: "sg-pillar-text" }, p.children));
  }

  function Logo(p) {
    var mark = p.mark || "wrap", size = p.size || 48, showWord = p.wordmark !== false;
    return h("span", { className: cx("sg-logo", "sg-logo-" + mark, p.className), style: { "--sg-logo-size": size + "px" }, role: "img", "aria-label": "segurinho" },
      h("img", { className: "sg-logo-mark", src: IMG[mark], alt: "", width: size, height: size }),
      showWord ? h("span", { className: "sg-logo-word", "aria-hidden": "true" }, "segurinho") : null);
  }

  function AppIcon(p) {
    var mark = p.mark || "wrap", size = p.size || 84;
    return h("span", { className: cx("sg-appicon", "sg-appicon-" + mark, p.className), style: { width: size, height: size, borderRadius: Math.round(size / 6) }, role: "img", "aria-label": "segurinho app icon" },
      h("img", { src: mark === "pill" ? IMG.pillReversed : IMG.wrap, alt: "", style: { width: Math.round(size * 0.68), height: Math.round(size * 0.68) } }));
  }

  function AppHeader(p) {
    return h("header", { className: cx("sg-appheader", p.className) },
      h("img", { className: cx("sg-appheader-mark", (p.mark || "wrap") === "wrap" && "sg-appheader-mark-wrap"), src: IMG[p.mark || "wrap"], alt: "" }),
      h("span", { className: "sg-appheader-word" }, "segurinho"),
      p.right ? h("div", { className: "sg-appheader-right" }, p.right) : null);
  }

  function TaglineCard(p) {
    var tone = p.tone || "cloud";
    return h("article", { className: cx("sg-tagline", "sg-tagline-" + tone, p.className) },
      p.eyebrow ? h("p", { className: "sg-tagline-eyebrow" }, p.eyebrow) : null,
      h("p", { className: "sg-tagline-line" }, p.tagline),
      p.children ? h("p", { className: "sg-tagline-note" }, p.children) : null);
  }

  var api = { Button: Button, Badge: Badge, TextField: TextField, HeadsUp: HeadsUp, PolicyCard: PolicyCard, PillarCard: PillarCard, Logo: Logo, AppIcon: AppIcon, AppHeader: AppHeader, TaglineCard: TaglineCard, images: IMG };
  window.Segurinho = Object.assign(window.Segurinho || {}, api);
})();
