export function analyzeResume(text) {
    const sections = checkSections(text);
    const impact = checkQuantifiedImpact(text);
    const repetition = checkRepetition(text);
    const spelling = checkSpelling(text);
    const atsParse = { score: 100, status: 'pass', issues: [] }; // If text is extracted, it's parseable

    // Calculate weighted score
    // Weights: Content (sections) 30%, Impact 25%, Spelling 20%, Repetition 15%, ATS 10%
    const totalScore = Math.round(
        (sections.score * 0.3) +
        (impact.score * 0.25) +
        (spelling.score * 0.2) +
        (repetition.score * 0.15) +
        (atsParse.score * 0.1)
    );

    return {
        totalScore,
        checks: [
            { title: "Content & Sections", ...sections },
            { title: "ATS Parse Rate", ...atsParse },
            { title: "Quantifying Impact", ...impact, isPremium: true },
            { title: "Repetition", ...repetition },
            { title: "Spelling & Grammar", ...spelling, isPremium: true },
        ]
    };
}

function checkSections(text) {
    const requiredSections = ['experience', 'education', 'skills', 'summary', 'projects'];
    const foundSections = requiredSections.filter(section =>
        new RegExp(section, 'i').test(text)
    );

    const missingSections = requiredSections.filter(s => !foundSections.includes(s));
    const score = Math.round((foundSections.length / requiredSections.length) * 100);

    return {
        score,
        status: score === 100 ? 'pass' : (score > 60 ? 'warning' : 'fail'),
        issues: missingSections.map(s => `Missing section: ${s.charAt(0).toUpperCase() + s.slice(1)}`)
    };
}

function checkQuantifiedImpact(text) {
    // Look for numbers, percentages, currency
    const numberMatches = text.match(/\d+[%$]?/g) || [];
    const score = Math.min(100, numberMatches.length * 10); // Cap at 10 matches for 100%

    return {
        score,
        status: score > 70 ? 'pass' : (score > 30 ? 'warning' : 'fail'),
        issues: score < 70 ? ["Add more numbers, percentages, or metrics to quantify your achievements."] : []
    };
}

function checkRepetition(text) {
    const words = text.toLowerCase().match(/\b\w+\b/g) || [];
    const wordCounts = {};
    const ignoreWords = ['and', 'the', 'to', 'in', 'of', 'a', 'for', 'with', 'on', 'at', 'i', 'my'];

    words.forEach(word => {
        if (word.length > 3 && !ignoreWords.includes(word)) {
            wordCounts[word] = (wordCounts[word] || 0) + 1;
        }
    });

    const repeatedWords = Object.entries(wordCounts)
        .filter(([_, count]) => count > 5)
        .sort((a, b) => b[1] - a[1]); // Sort by count descending

    const score = Math.max(0, 100 - (repeatedWords.length * 10));

    const issues = repeatedWords.map(([word, count]) =>
        `Word '${word}' appears ${count} times. Consider using synonyms.`
    );

    return {
        score,
        status: score > 80 ? 'pass' : 'warning',
        issues
    };
}

function checkSpelling(text) {
    // Very basic heuristic check for common mistakes or just a placeholder
    // Real spellcheck requires a huge dictionary or API

    const commonErrors = {
        'manger': 'manager',
        'teh': 'the',
        'recieved': 'received',
        'acheived': 'achieved',
        'seperate': 'separate',
        'dependant': 'dependent'
    };

    const foundErrors = [];
    Object.keys(commonErrors).forEach(error => {
        if (new RegExp(`\\b${error}\\b`, 'i').test(text)) {
            foundErrors.push(`Possible typo: '${error}' (should be '${commonErrors[error]}')`);
        }
    });

    // Also check for "I" usage in bullet points (heuristic: "I [verb]")
    // This is subjective, but "I" is often discouraged
    const iMatches = text.match(/\bI\b/g) || [];
    if (iMatches.length > 5) {
        foundErrors.push(`Avoid using personal pronouns like 'I' (${iMatches.length} found).`);
    }

    const score = Math.max(0, 100 - (foundErrors.length * 20));

    return {
        score,
        status: score === 100 ? 'pass' : 'fail',
        issues: foundErrors
    };
}
