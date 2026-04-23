const name = "Zara Darkbane";
const characterClass = "Hechicera";
const level = 7;

let health = 80;
let mana = 120;
const attack = 45;
const defense = 30;


function calculateDamage(attackValue, defenseValue) {
  const damage = attackValue - defenseValue;
  return damage < 0 ? 0 : damage;
}


const isAlive = (currentHealth) => currentHealth > 0;


const canCastSpell = (currentMana, spellCost, isStunned) =>
  currentMana >= spellCost && !isStunned;


function getPresentation(characterName, characterClassValue, characterLevel) {
  return `${characterName} — ${characterClassValue} (Nivel ${characterLevel})`;
}

 
const spellCost = 30;
const isStunned = false;


console.log("Daño:", calculateDamage(attack, defense));
console.log("¿Está viva?:", isAlive(health));
console.log("¿Puede lanzar hechizo?:", canCastSpell(mana, spellCost, isStunned));
console.log("Presentación:", getPresentation(name, characterClass, level));