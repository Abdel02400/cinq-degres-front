/* eslint-disable @typescript-eslint/no-unused-expressions */
/**
 * @returns boolean
 * Permet de contrôler si on est en local ou non
 */
const isLocal = (): boolean => {
  return import.meta.env.DEV;
};

/**
 *
 * @param path string
 * @returns string
 * Permet de charger les img correctement
 */
export function assets(path: string): string {
  if (isLocal()) return `/assets/images/${path}`;
  return `/build/images/${path}`;
}

/**
 * Permet de calculer offset top réel d'un element HTML
 * @param element HTMLElement
 * @returns number
 */
export const getOffsetTop = (element: HTMLElement): number => {
  let el = element;
  let y = 0;
  while (el !== null && el.offsetTop !== null) {
    y += el.offsetTop;
    el = el.offsetParent as HTMLElement;
  }
  return y;
};

/**
 * Permet d'enlever tous les espaces multiples sur une chaine de caractère
 * @param element string
 * @returns string
 */
export const removeMultipleSpaceFromString = (element: string): string => {
  return element.replace(/\s\s+/g, ' ');
};

function toVal(mix: ClassValue) {
  let k;
  let y;
  let str = '';

  if (typeof mix === 'string' || typeof mix === 'number') {
    str += mix;
  } else if (typeof mix === 'object') {
    if (Array.isArray(mix)) {
      for (k = 0; k < mix.length; k++) {
        if (mix[k]) {
          if ((y = toVal(mix[k]))) {
            str && (str += ' ');
            str += y;
          }
        }
      }
    } else {
      if (mix === null) return str;

      for (k in mix) {
        if (mix[k]) {
          str && (str += ' ');
          str += k;
        }
      }
    }
  }

  return str;
}

interface ClassDictionary {
  [id: string]: any;
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface ClassArray extends Array<ClassValue> {}

type ClassValue = string | number | ClassDictionary | ClassArray | undefined | null | boolean;

/**
 * Permet de transformer un tableau de class en string
 * @param args ClassValue[]
 * @returns string
 */
export function clsx(...args: ClassValue[]): string {
  let i = 0;
  let tmp;
  let x;
  let str = '';
  while (i < args.length) {
    if ((tmp = args[i++])) {
      if ((x = toVal(tmp))) {
        str && (str += ' ');
        str += x;
      }
    }
  }
  return str;
}
