(function () {
  "use strict";

  /* Credenciales de EmailJS para el envío del brief. La public key es pública por diseño. */
  var EMAILJS_CONFIG = {
    SERVICE_ID: "service_qp4hzh2",
    TEMPLATE_ID: "template_3dytn6i",
    PUBLIC_KEY: "YWUZ6WAtgcUJkwCB_"
  };
  /* Worker desplegado en Cloudflare con el binding TU_BUCKET al bucket R2 webnicomelo. */
  var BRIEF_UPLOAD_URL = "https://brief-uploader.nicolasignacio-melo.workers.dev";

  var form = document.getElementById("briefForm");
  if (!form) return;

  var status = document.getElementById("briefStatus");
  var submitButton = document.getElementById("briefSubmit");
  var downloadButton = document.getElementById("briefDownload");
  var fields = {
    nameCompany: document.getElementById("briefNameCompany"),
    email: document.getElementById("briefEmail"),
    projectType: document.getElementById("briefProjectType"),
    description: document.getElementById("briefDescription"),
    references: document.getElementById("briefReferences"),
    shootDates: document.getElementById("briefShootDates"),
    location: document.getElementById("briefLocation"),
    budget: document.getElementById("briefBudget"),
    privacy: document.getElementById("briefPrivacy"),
    gotcha: document.getElementById("briefGotcha")
  };
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function isConfigured() {
    return Boolean(
      EMAILJS_CONFIG.SERVICE_ID && EMAILJS_CONFIG.SERVICE_ID.indexOf("YOUR_") !== 0 &&
      EMAILJS_CONFIG.TEMPLATE_ID && EMAILJS_CONFIG.TEMPLATE_ID.indexOf("YOUR_") !== 0 &&
      EMAILJS_CONFIG.PUBLIC_KEY && EMAILJS_CONFIG.PUBLIC_KEY.indexOf("YOUR_") !== 0
    );
  }

  function textFor(key) {
    var node = form.querySelector('.brief-form__templates [data-i18n="' + key + '"]');
    return node ? node.textContent : key;
  }

  function setStatus(key, state) {
    if (!status) return;
    status.setAttribute("data-i18n", key);
    status.setAttribute("data-state", state);
    status.textContent = textFor(key);
  }

  function clearInvalid(field) {
    if (field) field.removeAttribute("aria-invalid");
  }

  function setSubmitting(sending) {
    if (submitButton) submitButton.disabled = Boolean(sending);
    form.setAttribute("aria-busy", sending ? "true" : "false");
  }

  function validate() {
    var checks = [
      { field: fields.nameCompany, valid: Boolean(fields.nameCompany && fields.nameCompany.value.trim()) },
      { field: fields.email, valid: Boolean(fields.email && emailPattern.test(fields.email.value.trim())) },
      { field: fields.projectType, valid: Boolean(fields.projectType && fields.projectType.value.trim()) },
      { field: fields.description, valid: Boolean(fields.description && fields.description.value.trim()) },
      { field: fields.references, valid: Boolean(fields.references && fields.references.value.trim()) },
      { field: fields.shootDates, valid: Boolean(fields.shootDates && fields.shootDates.value.trim()) },
      { field: fields.location, valid: Boolean(fields.location && fields.location.value.trim()) },
      { field: fields.privacy, valid: Boolean(fields.privacy && fields.privacy.checked) }
    ];
    var firstInvalid = null;
    for (var i = 0; i < checks.length; i++) {
      if (checks[i].valid) {
        clearInvalid(checks[i].field);
      } else {
        if (checks[i].field) checks[i].field.setAttribute("aria-invalid", "true");
        if (!firstInvalid) firstInvalid = checks[i].field;
      }
    }
    if (firstInvalid) {
      setStatus("contact.formInvalid", "error");
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  var editable = [fields.nameCompany, fields.email, fields.projectType, fields.description, fields.references, fields.shootDates, fields.location, fields.privacy];
  for (var e = 0; e < editable.length; e++) {
    if (!editable[e]) continue;
    editable[e].addEventListener("input", function () { clearInvalid(this); });
    editable[e].addEventListener("change", function () { clearInvalid(this); });
  }

  function formatDateTime(date) {
    try {
      return new Intl.DateTimeFormat("es-ES", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }).format(date);
    } catch (error) {
      return date.toLocaleString();
    }
  }

  function fileStamp(date) {
    function pad(value) { return value < 10 ? "0" + value : String(value); }
    return date.getFullYear() + pad(date.getMonth() + 1) + pad(date.getDate()) + "-" + pad(date.getHours()) + pad(date.getMinutes());
  }

  function uploadPdf(pdf) {
    var formData = new FormData();
    formData.append("file", new Blob([pdf.doc.output("arraybuffer")], { type: "application/pdf" }), pdf.filename);
    return fetch(BRIEF_UPLOAD_URL, {
      method: "POST",
      body: formData
    }).then(function (response) {
      if (!response.ok) throw new Error("upload");
      return response.json();
    }).then(function (result) {
      if (!result || typeof result.url !== "string" || !/^https:\/\//.test(result.url)) {
        throw new Error("upload");
      }
      return result.url;
    });
  }

  function collect() {
    return {
      nameCompany: fields.nameCompany.value.trim(),
      email: fields.email.value.trim(),
      projectType: fields.projectType.value.trim(),
      description: fields.description.value.trim(),
      references: fields.references.value.trim(),
      shootDates: fields.shootDates.value.trim(),
      location: fields.location.value.trim(),
      budget: fields.budget.value.trim(),
      privacy: Boolean(fields.privacy.checked),
      submittedAt: new Date()
    };
  }

  /*
   * jsPDF dibuja los valores como texto nativo. No se inserta ninguna imagen
   * ni captura: las referencias se imprimen como texto, tal como se escriben.
   */
  function buildPdf(data) {
    if (!window.jspdf || !window.jspdf.jsPDF) {
      throw new Error("jsPDF no está disponible");
    }

    var doc = new window.jspdf.jsPDF({ unit: "pt", format: "a4", compress: true });
    var pageWidth = doc.internal.pageSize.getWidth();
    var pageHeight = doc.internal.pageSize.getHeight();
    var margin = 48;
    var contentWidth = pageWidth - margin * 2;
    var y = 54;
    var dateText = formatDateTime(data.submittedAt);

    doc.setProperties({
      title: "Brief de proyecto — Nicolás Melo",
      author: "Nicolás Melo",
      subject: "Brief de proyecto",
      creator: "nicomelo.com"
    });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(18, 18, 18);
    doc.text("Brief de proyecto — Nicolás Melo", margin, y);
    y += 20;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(90, 90, 90);
    doc.text("Fecha de envío: " + dateText, margin, y);
    y += 16;

    doc.setDrawColor(160, 160, 160);
    doc.line(margin, y, pageWidth - margin, y);
    y += 30;

    function addPageIfNeeded(extra) {
      if (y + extra > pageHeight - 48) {
        doc.addPage();
        y = 56;
      }
    }

    function wrapText(value, fontSize) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(fontSize);
      var paragraphs = String(value || "").replace(/\r/g, "").split("\n");
      var lines = [];
      for (var p = 0; p < paragraphs.length; p++) {
        var words = paragraphs[p].split(/\s+/);
        var current = "";
        if (!paragraphs[p]) {
          lines.push("");
          continue;
        }
        for (var w = 0; w < words.length; w++) {
          var word = words[w];
          var candidate = current ? current + " " + word : word;
          if (doc.getTextWidth(candidate) <= contentWidth) {
            current = candidate;
            continue;
          }
          if (current) {
            lines.push(current);
            current = "";
          }
          if (doc.getTextWidth(word) > contentWidth) {
            var chunk = "";
            for (var c = 0; c < word.length; c++) {
              var next = chunk + word.charAt(c);
              if (doc.getTextWidth(next) > contentWidth && chunk) {
                lines.push(chunk);
                chunk = word.charAt(c);
              } else {
                chunk = next;
              }
            }
            current = chunk;
          } else {
            current = word;
          }
        }
        lines.push(current);
      }
      return lines;
    }

    function addField(label, value) {
      addPageIfNeeded(46);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.setTextColor(95, 95, 95);
      doc.text(label.toUpperCase(), margin, y);
      y += 14;

      var lines = wrapText(value || "No indicado", 10);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(25, 25, 25);
      for (var i = 0; i < lines.length; i++) {
        addPageIfNeeded(14);
        doc.text(lines[i], margin, y);
        y += 13.5;
      }
      y += 12;
    }

    addField("Nombre y empresa", data.nameCompany);
    addField("Email de contacto", data.email);
    addField("Tipo de proyecto", data.projectType);
    addField("Descripción del proyecto", data.description);
    addField("Referencias visuales o enlaces", data.references);
    addField("Fechas estimadas de rodaje", data.shootDates);
    addField("Localización prevista", data.location);
    addField("Presupuesto orientativo", data.budget || "No indicado");
    addField("Política de privacidad", data.privacy ? "Aceptada" : "No aceptada");

    return {
      doc: doc,
      filename: "brief-proyecto-" + fileStamp(data.submittedAt) + ".pdf",
      pages: doc.getNumberOfPages(),
      dateText: dateText
    };
  }

  function buildSummary(data, dateText) {
    return [
      "Brief de proyecto — Nicolás Melo",
      "Fecha de envío: " + dateText,
      "Nombre y empresa: " + data.nameCompany,
      "Email: " + data.email,
      "Tipo de proyecto: " + data.projectType,
      "Presupuesto orientativo: " + (data.budget || "No indicado")
    ].join("\n");
  }

  function buildBriefText(data, dateText) {
    return [
      "Brief de proyecto — Nicolás Melo",
      "Fecha de envío: " + dateText,
      "",
      "Nombre y empresa: " + data.nameCompany,
      "Email: " + data.email,
      "Tipo de proyecto: " + data.projectType,
      "",
      "Descripción del proyecto:",
      data.description,
      "",
      "Referencias visuales o enlaces:",
      data.references,
      "",
      "Fechas estimadas de rodaje: " + data.shootDates,
      "Localización prevista: " + data.location,
      "Presupuesto orientativo: " + (data.budget || "No indicado"),
      "Política de privacidad: " + (data.privacy ? "Aceptada" : "No aceptada")
    ].join("\n");
  }

  if (downloadButton) {
    downloadButton.addEventListener("click", function () {
      if (!window.jspdf || !window.jspdf.jsPDF) {
        setStatus("brief.pdfError", "error");
        return;
      }
      try {
        var data = collect();
        var pdf = buildPdf(data);
        pdf.doc.save(pdf.filename);
      } catch (error) {
        setStatus("brief.pdfError", "error");
      }
    });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (submitButton && submitButton.disabled) return;

    if (fields.gotcha && fields.gotcha.value.trim()) {
      form.reset();
      setStatus("brief.success", "success");
      return;
    }

    if (!validate()) return;
    if (!isConfigured()) {
      setStatus("brief.config", "error");
      return;
    }
    if (!window.emailjs) {
      setStatus("brief.error", "error");
      return;
    }
    if (!window.jspdf || !window.jspdf.jsPDF) {
      setStatus("brief.pdfError", "error");
      return;
    }

    var data = collect();
    var pdf;
    try {
      pdf = buildPdf(data);
    } catch (error) {
      setStatus("brief.pdfError", "error");
      return;
    }

    setSubmitting(true);
    setStatus("brief.sending", "pending");

    uploadPdf(pdf).then(function (pdfUrl) {
      var params = {
        subject: "Brief de proyecto — " + data.nameCompany,
        from_email: data.email,
        summary: buildSummary(data, pdf.dateText),
        brief_text: buildBriefText(data, pdf.dateText),
        brief_pdf_url: pdfUrl
      };
      return window.emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, params, {
        publicKey: EMAILJS_CONFIG.PUBLIC_KEY
      }).then(function () {
        form.reset();
        for (var i = 0; i < editable.length; i++) clearInvalid(editable[i]);
        setStatus("brief.success", "success");
      }, function () {
        setStatus("brief.error", "error");
      });
    }, function () {
      setStatus("brief.uploadError", "error");
    }).then(function () {
      setSubmitting(false);
    });
  });
})();
