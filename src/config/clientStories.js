const sourceBusiness = 'Wellness Redefined'
const sourceRoot = 'https://img.flexifunnels.com/images/5147/'
const imageRoot = `${import.meta.env.BASE_URL}images/client-stories/`
const approvedStories = [
  {
    "id": "poonam-shenoy",
    "clientName": "Poonam Shenoy",
    "initials": "PS",
    "rating": 4,
    "profileImage": "poonam-shenoy.png",
    "headline": "Insightful Nutrition Guidance",
    "description": "Appreciated the knowledge and guidance shared by the Wellness Redefined team.",
    "source": "g2mtq_750_IMG3049",
    "reviewReuseApproved": true,
    "photoReuseApproved": true
  },
  {
    "id": "kalpana-kawathekar-thakare",
    "clientName": "Kalpana Kawathekar Thakare",
    "initials": "KKT",
    "rating": 5,
    "profileImage": "kalpana-kawathekar-thakare.png",
    "headline": "Learning About Better Health",
    "description": "Shared a positive experience of learning about health practices and their benefits.",
    "source": "u3nzc_750_IMG3055",
    "reviewReuseApproved": true,
    "photoReuseApproved": true
  },
  {
    "id": "mangala-maheshkar",
    "clientName": "Mangala Maheshkar",
    "initials": "MM",
    "rating": 5,
    "profileImage": "mangala-maheshkar.png",
    "headline": "Healthy Food & Fitness Guidance",
    "description": "Appreciated the team's advice on fitness and healthier food choices.",
    "source": "q0nzm_750_IMG3048",
    "reviewReuseApproved": true,
    "photoReuseApproved": true
  },
  {
    "id": "jyoti-mane",
    "clientName": "Jyoti Mane",
    "initials": "JM",
    "rating": 5,
    "headline": "Confidence, Knowledge & Support",
    "description": "Valued the community's encouragement and ongoing coaching guidance.",
    "source": "a1njy_750_IMG3054",
    "reviewReuseApproved": true
  },
  {
    "id": "zaveria-mundasgar",
    "clientName": "Zaveria Mundasgar",
    "initials": "ZM",
    "rating": 5,
    "headline": "A Supportive Wellness Community",
    "description": "Appreciated the nutrition guidance and cooperative community.",
    "source": "a1njy_750_IMG3054",
    "reviewReuseApproved": true
  },
  {
    "id": "gauri-goriwale",
    "clientName": "Gauri Goriwale",
    "initials": "GG",
    "rating": 5,
    "profileImage": "gauri-goriwale.png",
    "headline": "Building a Positive Mindset",
    "description": "Highlighted the importance of mindset and expressed pride in being part of the community.",
    "source": "a1odu_750_IMG3056",
    "reviewReuseApproved": true,
    "photoReuseApproved": true
  },
  {
    "id": "smita-bendre",
    "clientName": "Smita Bendre",
    "initials": "SB",
    "rating": 5,
    "headline": "Consistent Lifestyle Guidance",
    "description": "Enjoyed attending morning sessions, following coaching advice and connecting with community members.",
    "source": "yxnjq_750_IMG3047",
    "reviewReuseApproved": true
  },
  {
    "id": "nayan-patil",
    "clientName": "Nayan Patil",
    "initials": "NP",
    "rating": 5,
    "headline": "A Positive Wellness Experience",
    "description": "Shared a positive experience and encouraged healthier lifestyle choices.",
    "source": "y5mte_750_IMG3058",
    "reviewReuseApproved": true
  },
  {
    "id": "aisha-hamidani",
    "clientName": "Aisha Hamidani",
    "initials": "AH",
    "rating": 5,
    "headline": "Working Towards Wellness Goals",
    "description": "Expressed hope of achieving personal goals with community and coaching support.",
    "source": "y5mte_750_IMG3058",
    "reviewReuseApproved": true
  }
]

export const clientStoryCards = approvedStories
  .map(({ source, ...story }) => ({
    location: null,
    profileImage: null,
    photoReuseApproved: false,
    reviewReuseApproved: false,
    ...story,
    sourceUrl: `${sourceRoot}${source}.PNG`,
    sourceBusiness,
  }))
  .filter(({ reviewReuseApproved }) => reviewReuseApproved)
  .map((story) => ({
    ...story,
    profileImage: story.profileImage && story.photoReuseApproved
      ? `${imageRoot}${encodeURIComponent(story.profileImage)}`
      : null,
  }))
