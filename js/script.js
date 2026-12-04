// ハンバーガーメニュー
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('js-hamburger');
  const nav = document.getElementById('js-nav');

  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('is-active');
      nav.classList.toggle('is-active');
    });

    // メニュー内のリンクをクリックしたときにもメニューを閉じる場合
    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('is-active');
        nav.classList.remove('is-active');
      });
    });
  }
});


// お問い合わせ

// 区分
const radioButtons = document.querySelectorAll('input[name="区分"]');
const companyFields = document.getElementById('company-fields');

companyFields.style.display = 'block';

radioButtons.forEach(radio => {
    radio.addEventListener('change', (e) => {
        if (e.target.value === '企業') {
            companyFields.style.display = 'block';
        } else {
            companyFields.style.display = 'none';
        }
    });
});

// ---ご要件の切り替え ---
const reqRadioButtons = document.querySelectorAll('input[name="要件"]');
const internshipFields = document.getElementById('internship-fields');
const reviewFields = document.getElementById('review-fields');
const otherFields = document.getElementById('other-fields');
const jikiSelect = document.getElementById('jiki');
const sonotatext = document.getElementById('sonotatext');

reqRadioButtons.forEach(radio => {
    radio.addEventListener('change', (e) => {
        internshipFields.style.display = 'none';
        reviewFields.style.display = 'none';
        otherFields.style.display = 'none';
        jikiSelect.removeAttribute('required');
        sonotatext.removeAttribute('required');

        if (e.target.value === 'インターンシップ') {
            internshipFields.style.display = 'block';
            jikiSelect.setAttribute('required', 'required');
        } else if (e.target.value === '感想') {
            reviewFields.style.display = 'block';
        } else if (e.target.value === 'その他') {
            otherFields.style.display = 'block';
            sonotatext.setAttribute('required', 'required');
        }
    });
});