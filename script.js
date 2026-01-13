class Students {
    constructor(parametr) {
        this.name = parametr.name;
        this.surname = parametr.surname;
        this.group = parametr.group;
    }

    info() {
        console.log(`Студент: ${this.name} ${this.surname}, Група: ${this.group}`);
    }
}

const student1 = new Students({
    name: 'Андрій',
    surname: 'Петров',
    group: '40-IS'
});

const student2 = new Students({
    name: 'Олена',
    surname: 'Коваленко',
    group: '40-IS'
});

console.log();
student1.info();
student2.info();