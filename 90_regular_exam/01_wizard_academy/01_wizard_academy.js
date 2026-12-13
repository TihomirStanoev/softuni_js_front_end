function wizardAcademy(data) {

    class Student {
        maxMana = 100;
        constructor(name, spells, mana) {
            this.name = name;
            this.spells = spells;
            this.mana = mana;
        }

        castSpell(spell, mana) {
            const manaRequired = Number(mana);
            if (!this.spells.includes(spell) || this.mana <= 0 || this.mana < manaRequired) {
                return `${this.name} cannot cast ${spell} due to lack of Spell or mana!`
            }

            this.mana -= manaRequired;
            return `${this.name} successfully cast ${spell} and now has ${this.mana} mana!`
        }

        meditate(mana) {
            const manaRecovered = Number(mana);
            if (this.mana >= this.maxMana) {
                return `${this.name} is already at full mana!`
            }
            const oldMana = this.mana;
            this.mana = Math.min(this.maxMana, this.mana + manaRecovered);

            return `${this.name} meditated and recovered ${this.mana - oldMana} mana!`
        }

        learn(newSpell) {
            if(this.spells.includes(newSpell)) {
                return `${this.name} already knows ${newSpell}.`
            }
            this.spells.push(newSpell);
            return `${this.name} has learned ${newSpell}!`
        }
        get info() {
            return `Student: ${this.name}
- Spells: ${this.spells.join(', ')}
- Mana: ${this.mana}`
        }
    }


    function createStudent(studentData) {
        const [name, spells, mana] = studentData.split('-');
        return new Student(name, spells.split(','), Number(mana));
    }

    const n = Number(data[0])+1;
    const students = data.slice(1,n);
    const commands = data.slice(n);
    const studentObjects = {};


    for (const student of students) {
        const studentObj = createStudent(student);
        studentObjects[studentObj.name] = studentObj;
    }

    let command = commands[0];
    let index = 1;


    while (command !== 'Spell Concluded!') {

        const rowData = command.split(' * ')
        const student = studentObjects[rowData[1]];


        switch (rowData[0]) {
            case 'Cast Spell':
                console.log(student.castSpell(rowData[2], Number(rowData[3])));
                break;
            case 'Meditate':
                console.log(student.meditate(rowData[2], Number(rowData[3])));
                break;
            case 'Learn':
                console.log(student.learn(rowData[2]));
                break;
        }
        command = commands[index++];
    }

    Object.values(studentObjects).forEach(s => console.log(s.info));
}






wizardAcademy([
"3",
"Harry Potter-Lumos,Wingardium Leviosa-80",
"Hermione Granger-Stupefy,Expecto Patronum-10",
"Ron Weasley-Expelliarmus-60",
"Cast Spell * Harry Potter * Wingardium Leviosa * 30",
"Meditate * Hermione Granger * 20",
"Meditate * Ron Weasley * 50",
"Learn * Ron Weasley * Accio",
"Cast Spell * Ron Weasley * Accio * 70",
"Spell Concluded!"
])