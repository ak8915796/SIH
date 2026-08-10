/* ============================================================
   Udyog Saarthi - Smart Apply Flow
   ============================================================ */
(function () {
  'use strict';

  var currentJob = null;
  var currentUser = null;

  function tr(key) {
    return (window.i18n && window.i18n.t) ? window.i18n.t(key) : key;
  }

  function getJobId() {
    return new URLSearchParams(location.search).get('job');
  }

  function getJobById(id) {
    var jobs = getJobs();
    var found = null;
    jobs.forEach(function (j) {
      if (String(j.id) === String(id)) found = j;
    });
    return found;
  }

  function $(id) {
    return document.getElementById(id);
  }

  function autofillPersonal() {
    var p = getUserProfile();
    if ($('name')) $('name').value = p.name || '';
    if ($('mobile')) $('mobile').value = p.mobile || '';
    if ($('email')) $('email').value = p.email || '';
    var loc = [p.city, p.state, p.country].filter(function (x) { return x; }).join(', ');
    if ($('location')) $('location').value = loc;
    if ($('skills')) $('skills').value = p.skills || '';

    // Autofill education & work from profile if present
    if (p.education) {
      if ($('qualification')) $('qualification').value = p.education.qualification || '';
      if ($('college')) $('college').value = p.education.college || '';
      if ($('graduationYear')) $('graduationYear').value = p.education.graduationYear || '';
    }
    if (p.work) {
      if ($('workCompany')) $('workCompany').value = p.work.company || '';
      if ($('workRole')) $('workRole').value = p.work.role || '';
      if ($('workDuration')) $('workDuration').value = p.work.duration || '';
      if ($('workResponsibilities')) $('workResponsibilities').value = p.work.responsibilities || '';
    }
  }

  function renderCompletion() {
    var pct = getProfileCompletion();
    var label = $('completionLabel');
    var bar = $('completionBar');
    var hint = $('completionHint');
    if (label) label.textContent = tr('apply.completion') + ' ' + pct + '%';
    if (bar) bar.style.width = pct + '%';
    if (hint) {
      var p = getUserProfile();
      var missing = [];
      if (!p.resume) missing.push(tr('apply.missResume'));
      if (!p.skills) missing.push(tr('apply.missSkills'));
      if (!p.education || !p.education.qualification) missing.push(tr('apply.missEducation'));
      if (missing.length) {
        hint.textContent = tr('apply.complete') + ' ' + missing.join(', ');
        hint.style.display = 'block';
      } else {
        hint.style.display = 'none';
      }
    }
  }

  function renderJobSummary() {
    var d = $('jobSummary');
    if (!d) return;
    if (!currentJob) {
      d.innerHTML = '<div class="apply-job-summary warn">' + tr('apply.noJob') + '</div>';
      return;
    }
    d.innerHTML =
      '<div class="apply-job-head">' +
        '<h2>' + currentJob.title + '</h2>' +
        '<p class="company"><b>' + currentJob.company + '</b></p>' +
        '<p>' + currentJob.location + ' • ' + currentJob.salary + ' • ' + (currentJob.type || 'Full-time') + '</p>' +
        '<p class="desc">' + currentJob.description + '</p>' +
      '</div>';
  }

  function renderAdditionalQuestions() {
    var c = $('additionalQuestions');
    if (!c || !currentJob) return;
    // Employer-defined questions associated with the job (if any)
    var qs = (currentJob.additionalQuestions && currentJob.additionalQuestions.length) ?
      currentJob.additionalQuestions : [];
    if (qs.length === 0) {
      c.innerHTML = '<p class="empty">' + tr('apply.noAdditional') + '</p>';
      return;
    }
    c.innerHTML = qs.map(function (q, i) {
      return '<div class="elig-row">' +
        '<label>' + q + '</label>' +
        '<select data-add-q-index="' + i + '">' +
          '<option value="">Select</option>' +
          '<option value="Yes">Yes</option>' +
          '<option value="No">No</option>' +
        '</select>' +
      '</div>';
    }).join('');
  }

  function readResume() {
    var input = $('resume');
    var status = $('resumeStatus');
    var resumeData = getUserProfile().resume || '';
    if (input && input.files && input.files[0]) {
      return readFileAsDataURL(input.files[0]).then(function (data) {
        if (status) status.textContent = input.files[0].name;
        return data;
      });
    }
    if (status && !resumeData) status.textContent = tr('apply.noResumeOnFile');
    return Promise.resolve(resumeData);
  }

  function readCertificates() {
    var input = $('certificates');
    if (!input || !input.files || input.files.length === 0) return Promise.resolve([]);
    var files = Array.prototype.slice.call(input.files);
    return Promise.all(files.map(function (f) { return readFileAsDataURL(f); }));
  }

  function readFileAsDataURL(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () { resolve(reader.result); };
      reader.onerror = function () { reject(reader.error); };
      reader.readAsDataURL(file);
    });
  }

  function collectForm(status) {
    var addAnswers = {};
    document.querySelectorAll('[data-add-q-index]').forEach(function (sel) {
      addAnswers[sel.getAttribute('data-add-q-index')] = sel.value;
    });
    return {
      applicationId: generateApplicationId(),
      status: status,
      name: $('name').value,
      mobile: $('mobile').value,
      email: $('email').value,
      location: $('location').value,
      interest: $('interest').value,
      skills: $('skills').value,
      experience: $('experience').value,
      notice: $('notice').value,
      expectedSalary: $('expectedSalary').value,
      interviewLang: $('interviewLang').value,
      qualification: $('qualification').value,
      college: $('college').value,
      graduationYear: $('graduationYear').value,
      workCompany: $('workCompany').value,
      workRole: $('workRole').value,
      workDuration: $('workDuration').value,
      workResponsibilities: $('workResponsibilities').value,
      portfolio: $('portfolio').value,
      coverLetter: $('coverLetter').value,
      legallyEligible: $('legallyEligible').value,
      relocate: $('relocate').value,
      requiredExperience: $('requiredExperience').value,
      shiftWork: $('shiftWork').value,
      certifications: $('certificationsNeed').value,
      declAccurate: $('declAccurate').checked,
      declAgreeContact: $('declAgreeContact').checked,
      additionalAnswers: addAnswers
    };
  }

  function validateForSubmit(form, hasResume) {
    var errors = [];
    if (!hasResume) errors.push(tr('apply.errResume'));
    if (!form.interest) errors.push(tr('apply.errInterest'));
    if (!form.legallyEligible) errors.push(tr('apply.errLegal'));
    if (!form.relocate) errors.push(tr('apply.errRelocate'));
    if (!form.requiredExperience) errors.push(tr('apply.errReqExp'));
    if (!form.shiftWork) errors.push(tr('apply.errShift'));
    if (!form.certifications) errors.push(tr('apply.errCert'));
    if (!form.declAccurate || !form.declAgreeContact) errors.push(tr('apply.errDecl'));
    return errors;
  }

  function saveDraft() {
    if (!currentJob) return;
    var form = collectForm('Draft');
    readResume().then(function (resume) {
      form.resume = resume;
      var drafts = getApplicationDrafts();
      drafts.push({ jobId: currentJob.id, form: form, savedAt: new Date().toISOString() });
      saveApplicationDrafts(drafts);
      if (window.DB) window.DB.logActivity({ email: currentUser ? currentUser.email : 'unknown', type: 'draft', detail: 'Saved draft for: ' + currentJob.title });
      alert(tr('apply.draftSaved'));
    });
  }

  function submitApplication() {
    if (!currentJob) return;
    var form = collectForm('Submitted');
    readResume().then(function (resume) {
      form.resume = resume;
      var errors = validateForSubmit(form, !!resume);
      if (errors.length) {
        alert(errors.join('\n'));
        return;
      }
      readCertificates().then(function (certs) {
        form.certificates = certs;
        var record = buildApplicationRecord(form, currentJob, currentUser);

        // Remove any draft for this job
        var drafts = getApplicationDrafts().filter(function (d) { return String(d.jobId) !== String(currentJob.id); });
        saveApplicationDrafts(drafts);

        var apps = getApplications();
        // Prevent duplicate submission for same job
        var dup = false;
        apps.forEach(function (a) {
          if (String(a.jobId) === String(currentJob.id)) dup = true;
        });
        if (dup) {
          alert(tr('apply.alreadyApplied'));
          return;
        }
        apps.push(record);
        saveApplications(apps);

        if (window.DB) window.DB.logActivity({ email: currentUser ? currentUser.email : 'unknown', name: currentUser ? currentUser.name : '', type: 'apply', detail: 'Applied to: ' + currentJob.title });

        showConfirmation(record);
      });
    });
  }

  function showConfirmation(record) {
    $('applyPage').style.display = 'none';
    if ($('confAppId')) $('confAppId').textContent = record.applicationId;
    if ($('confJob')) $('confJob').textContent = record.title + ' — ' + record.company;
    if ($('confStatus')) $('confStatus').textContent = record.status;
    $('confirmationPage').style.display = 'block';
    window.scrollTo(0, 0);
  }

  function cancelApply() {
    if (confirm(tr('apply.cancelConfirm'))) {
      location.href = 'job-details.html?job=' + currentJob.id;
    }
  }

  function init() {
    currentUser = getCurrentUser();
    if (!isLoggedIn() || !currentUser) {
      alert(tr('apply.loginFirst'));
      location.href = 'login.html';
      return;
    }
    var id = getJobId();
    currentJob = getJobById(id);
    if (!currentJob) {
      alert(tr('apply.noJob'));
      location.href = 'jobs.html';
      return;
    }
    renderJobSummary();
    renderAdditionalQuestions();
    autofillPersonal();
    renderCompletion();
  }

document.addEventListener('DOMContentLoaded', init);

  // Expose global handlers used by inline onclick attributes
  window.saveDraft = saveDraft;
  window.submitApplication = submitApplication;
  window.cancelApply = cancelApply;
})();
