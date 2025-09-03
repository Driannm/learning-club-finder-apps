class Utils {
<<<<<<< HEAD
=======
  static emptyElement(element) {
    element.innerHTML = '';
  }

>>>>>>> c0a65af (chore: initial commit for Club Finder App project)
  static showElement(element) {
    element.style.display = 'block';
    element.hidden = false;
  }

  static hideElement(element) {
    element.style.display = 'none';
    element.hidden = true;
  }
<<<<<<< HEAD
=======

  static isValidInteger(newValue) {
    return Number.isNaN(newValue) || Number.isFinite(newValue);
  }
>>>>>>> c0a65af (chore: initial commit for Club Finder App project)
}

export default Utils;
