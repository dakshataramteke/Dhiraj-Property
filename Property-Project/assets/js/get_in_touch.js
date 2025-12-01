
    function openTourModal() {
      document.getElementById('tourModal').classList.remove('hidden');
    }
    function closeTourModal() {
      document.getElementById('tourModal').classList.add('hidden');
    }
    window.addEventListener('click', function (e) {
      const modal = document.getElementById('tourModal');
      if (e.target === modal) closeTourModal();
    });
    document.getElementById('tourForm').addEventListener('submit', function (e) {
      e.preventDefault();
      alert('✅ Thank you! Your tour request has been received. We will contact you shortly.');
      closeTourModal();
      this.reset();
    });
