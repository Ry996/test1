// 模拟学生数据
const students = [
    {
        name: "Mia Davis",
        major: "Political Science",
        numCredits: 12,
        fromWisconsin: true,
        interests: ["Camping", "Gardening"]
    },
    {
        name: "Lucas Clark",
        major: "Chemistry",
        numCredits: 13,
        fromWisconsin: true,
        interests: ["Filmmaking", "Swimming"]
    },
    {
        name: "Elijah Martinez",
        major: "Computer Science",
        numCredits: 16,
        fromWisconsin: false,
        interests: ["Cooking", "Painting"]
    },
    {
        name: "James Lee",
        major: "Chemistry",
        numCredits: 16,
        fromWisconsin: false,
        interests: ["Gaming", "Graphic Design"]
    },
    {
        name: "Emma Johnson",
        major: "History",
        numCredits: 15,
        fromWisconsin: false,
        interests: ["Music", "Traveling"]
    }
];

// 更新显示学生数据的函数
function displayStudents(filteredStudents) {
    const studentsList = document.getElementById('studentsList');
    studentsList.innerHTML = ''; // 清空当前显示的学生列表

    filteredStudents.forEach(student => {
        const studentCard = document.createElement('div');
        studentCard.classList.add('student-card', 'col-md-4');

        studentCard.innerHTML = `
            <h5>${student.name}</h5>
            <p><strong>Major:</strong> ${student.major}</p>
            <p><strong>Credits:</strong> ${student.numCredits}</p>
            <p><strong>From Wisconsin:</strong> ${student.fromWisconsin ? 'Yes' : 'No'}</p>
            <p><strong>Interests:</strong></p>
            <ul>
                ${student.interests.map(interest => `<li>${interest}</li>`).join('')}
            </ul>
        `;

        studentsList.appendChild(studentCard);
    });

    // 更新搜索结果数量
    document.getElementById('num-results').textContent = `Your search resulted in ${filteredStudents.length} student(s).`;
}

// 搜索功能
function handleSearch() {
    const nameSearch = document.getElementById('nameInput').value.toLowerCase();
    const majorSearch = document.getElementById('majorInput').value.toLowerCase();
    const interestSearch = document.getElementById('interestInput').value.toLowerCase();

    // 过滤符合搜索条件的学生
    const filteredStudents = students.filter(student => {
        const matchesName = student.name.toLowerCase().includes(nameSearch);
        const matchesMajor = student.major.toLowerCase().includes(majorSearch);
        const matchesInterest = student.interests.some(interest => interest.toLowerCase().includes(interestSearch));

        return matchesName && matchesMajor && matchesInterest;
    });

    displayStudents(filteredStudents);
}

// 初始加载时显示所有学生
displayStudents(students);

// 为搜索按钮添加事件监听器
document.getElementById('searchButton').addEventListener('click', handleSearch);
