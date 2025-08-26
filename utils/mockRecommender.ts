import careersData from '@/data/careers.json';

interface RecommendationInput {
  interests: string[];
  careerDomains: string[];
  subjectPreferences: string[];
  strengths: string;
  careerGoals: string;
}

interface CareerRecommendation {
  slug: string;
  title: string;
  summary: string;
  starterSalaryRange: string;
  outlookTag: string;
  difficulty: string;
  keySkills: string[];
  skillMatch: number;
  matchReason: string;
}

export function generateCareerRecommendations(input: RecommendationInput): CareerRecommendation[] {
  // Mock ML logic - in real app, this would call an ML model
  const { interests, careerDomains, subjectPreferences, strengths, careerGoals } = input;
  
  // Create scoring based on input
  const scoredCareers = careersData.map(career => {
    let score = 0;
    let matchReasons: string[] = [];

    // Check interests alignment
    const interestKeywords = interests.join(' ').toLowerCase();
    const careerKeywords = career.keySkills.join(' ').toLowerCase();
    if (interestKeywords.includes('technology') || interestKeywords.includes('programming')) {
      if (career.slug === 'software-engineer' || career.slug === 'data-scientist') {
        score += 30;
        matchReasons.push('Strong tech interest match');
      }
    }
    if (interestKeywords.includes('design') || interestKeywords.includes('creative')) {
      if (career.slug === 'ux-designer') {
        score += 30;
        matchReasons.push('Creative interests align well');
      }
    }
    if (interestKeywords.includes('marketing') || interestKeywords.includes('business')) {
      if (career.slug === 'digital-marketer' || career.slug === 'product-manager') {
        score += 30;
        matchReasons.push('Business acumen matches');
      }
    }

    // Check career domains
    careerDomains.forEach(domain => {
      if (domain.toLowerCase().includes('technology') && 
          (career.slug === 'software-engineer' || career.slug === 'data-scientist' || career.slug === 'cybersecurity-analyst')) {
        score += 25;
        matchReasons.push('Technology domain preference');
      }
      if (domain.toLowerCase().includes('creative') && career.slug === 'ux-designer') {
        score += 25;
        matchReasons.push('Creative field alignment');
      }
      if (domain.toLowerCase().includes('business') && 
          (career.slug === 'digital-marketer' || career.slug === 'product-manager')) {
        score += 25;
        matchReasons.push('Business domain match');
      }
    });

    // Check subject preferences
    subjectPreferences.forEach(subject => {
      const subjectLower = subject.toLowerCase();
      if ((subjectLower.includes('math') || subjectLower.includes('computer')) && 
          (career.slug === 'software-engineer' || career.slug === 'data-scientist')) {
        score += 20;
        matchReasons.push('STEM subject strength');
      }
      if (subjectLower.includes('art') && career.slug === 'ux-designer') {
        score += 20;
        matchReasons.push('Artistic background');
      }
    });

    // Add some randomization for variety
    score += Math.random() * 10;

    return {
      ...career,
      score,
      matchReason: matchReasons.length > 0 ? matchReasons[0] : 'Good overall fit'
    };
  });

  // Sort by score and return top 5
  const recommendations = scoredCareers
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((career, index) => ({
      slug: career.slug,
      title: career.title,
      summary: career.summary,
      starterSalaryRange: career.starterSalaryRange,
      outlookTag: career.outlookTag,
      difficulty: career.difficulty,
      keySkills: career.keySkills,
      skillMatch: Math.max(65, Math.min(98, career.skillMatch - (index * 5))), // Ensure realistic range
      matchReason: career.matchReason
    }));

  return recommendations;
}

// Generate skill match data for charts
export function generateSkillMatchData(career: string): Array<{ skill: string; match: number }> {
  const baseData = [
    { skill: 'Technical Skills', match: 0 },
    { skill: 'Communication', match: 0 },
    { skill: 'Problem Solving', match: 0 },
    { skill: 'Creativity', match: 0 },
    { skill: 'Leadership', match: 0 }
  ];

  // Customize based on career
  switch (career) {
    case 'software-engineer':
      return [
        { skill: 'Technical Skills', match: 95 },
        { skill: 'Communication', match: 75 },
        { skill: 'Problem Solving', match: 90 },
        { skill: 'Creativity', match: 80 },
        { skill: 'Leadership', match: 70 }
      ];
    case 'ux-designer':
      return [
        { skill: 'Technical Skills', match: 70 },
        { skill: 'Communication', match: 90 },
        { skill: 'Problem Solving', match: 85 },
        { skill: 'Creativity', match: 95 },
        { skill: 'Leadership', match: 75 }
      ];
    case 'data-scientist':
      return [
        { skill: 'Technical Skills', match: 90 },
        { skill: 'Communication', match: 80 },
        { skill: 'Problem Solving', match: 95 },
        { skill: 'Creativity', match: 75 },
        { skill: 'Leadership', match: 65 }
      ];
    default:
      return baseData.map(item => ({
        ...item,
        match: Math.floor(Math.random() * 40) + 60
      }));
  }
}