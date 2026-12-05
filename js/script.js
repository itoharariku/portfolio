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
    navLinks.forEach((link) => {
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
const companyNameInput = document.getElementById('company-name') || document.getElementById('companyname');

if (companyFields) {
  companyFields.style.display = 'block';
}

radioButtons.forEach((radio) => {
  radio.addEventListener('change', (e) => {
    if (!companyFields) return;

    if (e.target.value === '企業') {
      companyFields.style.display = 'block';
      if (companyNameInput) companyNameInput.required = true;
    } else {
      companyFields.style.display = 'none';
      if (companyNameInput) {
        companyNameInput.required = false;
        companyNameInput.value = '';
      }
    }
  });
});


// ---ご要件の切り替え ---
const reqRadioButtons = document.querySelectorAll('input[name="要件"]');
const internshipFields = document.getElementById('internship-fields');
const otherFields = document.getElementById('other-fields');
const dateSelect = document.getElementById('date');
const otherTextInput = document.getElementById('other-text');

const updateReqFields = (value) => {
  if (internshipFields) internshipFields.style.display = 'none';
  if (otherFields) otherFields.style.display = 'none';

  if (dateSelect) dateSelect.removeAttribute('required');
  if (otherTextInput) otherTextInput.removeAttribute('required');

  if (value === 'インターンシップ') {
    if (internshipFields) internshipFields.style.display = 'block';
    if (dateSelect) dateSelect.setAttribute('required', 'required');
  } else if (value === 'その他') {
    if (otherFields) otherFields.style.display = 'block';
    if (otherTextInput) otherTextInput.setAttribute('required', 'required');
  }
};

// 初期選択状態に合わせて反映
const checkedReq = document.querySelector('input[name="要件"]:checked');
if (checkedReq) {
  updateReqFields(checkedReq.value);
}

reqRadioButtons.forEach((radio) => {
  radio.addEventListener('change', (e) => {
    updateReqFields(e.target.value);
  });
});