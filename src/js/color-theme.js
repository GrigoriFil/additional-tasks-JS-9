const refs = {
  toggleCheckbox: document.querySelector('.js-toggle-checkbox'),
};

const setPageColorTheme = () => {
  const colorThemeFromLs = localStorage.getItem('page-color-theme');

  // console.log(colorThemeFromLs);

  if (colorThemeFromLs === 'dark') {
    document.body.dataset.colorScheme = 'dark';

    refs.toggleCheckbox.checked = true;
  } else {
    document.body.dataset.colorScheme = 'light';

    refs.toggleCheckbox.checked = false;
  }

  // console.log(colorThemeFromLs);
};

setPageColorTheme();

// console.log(refs);

const onToggleCheckboxChange = event =>{
  // console.dir(refs.toggleCheckbox);
  // console.log(event.target);

  const isToggleThemeActive = event.target.checked;

  // console.log(isToggleThemeActive);

  if (isToggleThemeActive) {
    document.body.dataset.colorScheme = 'dark';

    localStorage.setItem('page-color-theme', 'dark');
  } else {
    document.body.dataset.colorScheme = 'light';

    localStorage.setItem('page-color-theme', 'light');
  }
};

refs.toggleCheckbox.addEventListener('change', onToggleCheckboxChange);


// console.dir(document.body);