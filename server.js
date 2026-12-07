import express from "express";
import cors from "cors";
import "dotenv/config"


// Router
import townshipRouter from "./router/townshipRouter.js"
import translationRouter from "./router/translationsRouter.js";
import domesticHotelRouter from "./router/domesticHotelRouter.js";
import overseaHotelRouter from "./router/overseaHotelRouter.js";
import countryRouter from "./router/countryRouter.js"
import promotionHotelRouter from "./router/promotionHotelRouter.js";
import githubWebhookRouter from "./router/deployRouter.js";
import path from "path";
import airportRouter from "./router/airportRouter.js";
import airlineRouter from "./router/airlineRouter.js";
import routeRouter from "./router/routeRouter.js";
import flightRouter from "./router/flightRouter.js";
import bannerRouter from "./router/bannerRouter.js";
import expressReportCategoriesRouter from "./router/expressReportCategoryRouter.js";
import expressReportItemsRouter from "./router/expressReportItemRouter.js";
import cookieParser from "cookie-parser";
import authRouter from "./router/authRouter.js"
import trustCardsRouter from "./router/trustCardsRouter.js";
import bookingRouter from "./router/bookingRouter.js";
import airCheckInRouter from "./router/airCheckInRouter.js";
import faqsRouter from "./router/faqsRouter.js";
import guideTouter from "./router/hotelGuideRouter.js"
import guideRouter from "./router/guideRouter.js"
import reviewRouter from "./router/reviewRouter.js"
import rescheduleRequestRouter from "./router/rescheduleRequestRouter.js";
import refundRequestRouter from "./router/refundRequestRouter.js";
import helpfulRouter from "./router/helpfulRouter.js";
import domesticBookingRouter from "./router/domesticBookingRouter.js";
import overseaBookingRouter from "./router/overseaBookingRouter.js";
import allReviewRouter from "./router/allReviewRouter.js"
import tourBannerRouter from "./router/TravelRouter/tourBannerRouter.js"
import tourSectionRouter from "./router/TravelRouter/tourSectionRouter.js"
import domesticSectionRouter from "./router/TravelRouter/domesticSectionRouter.js"
import localSectionRouter from "./router/TravelRouter/localSectionRouter.js"
import tourDestinationRouter from "./router/TravelRouter/toueDestinationRouter.js"
import tourdepartRouter from "./router/TravelRouter/tourdepartRouter.js"
import tourPackageRouter from "./router/TravelRouter/tourPackageRouter.js"
import tourBookingRouter from "./router/TravelRouter/tourBookingRouter.js"
import tourDomesticRouter from "./router/TravelRouter/toueDomesticRouter.js"
import tourLocalRouter from "./router/TravelRouter/toueLocalRouter.js"
import tourDomesticPackageRouter from "./router/TravelRouter/tourDomesticPackageRouter.js"
import tourLocalPackageRouter from "./router/TravelRouter/tourLocalPackageRouter.js"
import tourDomesticBookingRouter from "./router/TravelRouter/tourDomesticBookingRouter.js"
import tourLocalBookingRouter from "./router/TravelRouter/tourLocalBookingRouter.js"
import newfeedRouter from "./router/TravelRouter/newfeedRouter.js";
import internationalRouter from "./router/TravelRouter/internationalDestinationRouter.js";
import internationalPackageRouter from "./router/TravelRouter/internationalPackageRouter.js";
import internationalBookingRouter from "./router/TravelRouter/interBookingRouter.js";
import internationalBannerRouter from "./router/TravelRouter/internationalBannerRouter.js";
import datTripDestinationRouter from "./router/TravelRouter/daytripDestinationRouter.js";
import dayTripPackageRouter from "./router/TravelRouter/daytripPackageRouter.js";
import dayTripBookingRouter from "./router/TravelRouter/daytripBookingRouter.js";
import dayTripBannerRouter from "./router/TravelRouter/daytripBannerRouter.js";
import studyBannerRouter from "./router/TravelRouter/studyBannerRouter.js";
import studyDestinationRouter from "./router/TravelRouter/studyDestinationRouter.js";
import studyBookingRouter from "./router/TravelRouter/studyBookingRouter.js";
import studyThemeRouter from "./router/TravelRouter/studyThemeRouter.js";
import studyThemeBookingRouter from "./router/TravelRouter/studyThemeBookingRouter.js";
import studyFeatureRouter from "./router/TravelRouter/studyFeatureRouter.js";
import internationalFeatureRouter from "./router/TravelRouter/internationalFeatureRouter.js";

import specialOffersAndDealsRouter from "./router/TravelRouter/specialOffersAndDealsRouter.js";
import travelGroupOnBannerRouter from "./router/TravelRouter/travelGroupOnBannerRouter.js";
import travelBannerImageRouter from "./router/TravelRouter/travelBannerImageRouter.js";
import travelTestimonialRouter from "./router/TravelRouter/travelTestimonialRouter.js";
import tourismTourPackageRouter from "./router/TravelRouter/tourismTourPackageRouter.js";
import tourismTourBookingRouter from "./router/TravelRouter/tourismTourBookingRouter.js";
import travelBannersUnityRouter from "./router/TravelRouter/travelBannersUnityRouter.js";
import travelStyleRouter from "./router/TravelRouter/travelStyleRouter.js";
import travelLocalPopularDestinationRouter from "./router/TravelRouter/travelLocalPopularDestinationRouter.js";
import localTourExploreAttractionRouter from "./router/TravelRouter/localTourExporeAttractionRouter.js";
import localExploreAttractionsBookingRouter from "./router/TravelRouter/localExploreAttractionsBookingRouter.js";
import localGroupToursRouter from "./router/TravelRouter/localGroupToursRouter.js";
import travelLocalGroupToursBookingRouter from "./router/TravelRouter/travelLocalGroupToursBookingRouter.js";
import privateSeasonalHotDestinationsRouter from "./router/TravelRouter/privateSeasonalHotDestinationsRouter.js";
import privateSeasonalHotDestinationsBookingRouter from "./router/TravelRouter/privateSeasonalHotDestinationsBookingRouter.js";
import travelDesignersRouter from "./router/TravelRouter/travelDesignersRouter.js";
import insuranceCoverageOptionsRouter from "./router/TravelRouter/insuranceCoverageOptionsRouter.js";
import insuranceCoverageFeaturesRouter from "./router/TravelRouter/insuranceCoverageFeaturesRouter.js";
import insuranceFAQsRouter from "./router/TravelRouter/insuranceFAQsRouter.js";
import insurancePartnersRouter from "./router/TravelRouter/insurancePartnersRouter.js";
import visaUnityRouter from "./router/visa/visaUnityRouter.js";
import visaServicesRouter from "./router/visa/visaServicesRouter.js";
import visaPopularDestinationsRouter from "./router/visa/visaPopularDestinationsRouter.js";
import privateStepsRouter from "./router/TravelRouter/privateStepsRouter.js";
import busAndBoatBannerRouter from "./router/busAndBoat/busAndBoatBannerRouter.js";
import busAndBoatUnityRouter from "./router/busAndBoat/busAndBoatUnityRouter.js";
import busAndBoatContactRouter from "./router/busAndBoat/busAndBoatContactRouter.js";
import busLinesRouter from "./router/busAndBoat/busLinesRouter.js";
import busRoutesRouter from "./router/busAndBoat/busRoutesRouter.js";
import busStepsRouter from "./router/busAndBoat/busStepsRouter.js";
import busWhyCardsRouter from "./router/busAndBoat/busWhyCardsRouter.js";
import boatTrustBadgesRouter from "./router/busAndBoat/boatTrustBadgesRouter.js";
import boatTicketsRouter from "./router/busAndBoat/boatTicketsRouter.js";


import eventServiceRouter from "./router/ticket/eventServiceRouter.js";
import eventSectionRouter from "./router/ticket/eventSectionRouter.js";
import eventCTARouter from "./router/ticket/eventSectionCTARouter.js";
import eventBadgeRouter from "./router/ticket/eventBadgeRouter.js";

import sportServiceRouter from "./router/ticket/sportServiceRouter.js";
import sportSectionRouter from "./router/ticket/sportSectionRouter.js";
import sportCTARouter from "./router/ticket/sportSectionCTARouter.js";
import sportBadgeRouter from "./router/ticket/sportBadgeRouter.js";
import insuranceFourStepsRouter from "./router/TravelRouter/insuranceFourStepsRouter.js";

// Car
import domesticCarRouter from "./router/car/domesticCar.route.js";
import domesticCarSectionRouter from "./router/car/overseaCarSection.route.js";
import domesticServiceSectionRouter from "./router/car//overseaServiceSection.route.js";
import overseaCarPackageRouter from "./router/car/overseaCarPackage.route.js";
import overseaServiceRouter from "./router/car/overseaService.route.js";
import overseaContentRouter from "./router/car/overseaContent.route.js";
import overseaBadgeRouter from "./router/car/overseaBadge.route.js";

const app = express();


// for image
app.use(
    "/images",
    express.static(
        path.join(process.cwd(), "images")
    )
);

app.use(express.urlencoded({ extended: true }));
app.use(express.json())
app.use(cookieParser());
app.use(cors())
app.use('/api', townshipRouter)
app.use("/api", translationRouter)
app.use("/api", domesticHotelRouter)
app.use("/api", overseaHotelRouter)
app.use("/api", countryRouter)
app.use("/api", promotionHotelRouter)
app.use("/api", airportRouter)
app.use("/api", airlineRouter)
app.use("/api", routeRouter)
app.use("/api", flightRouter)
app.use("/api", bannerRouter)
app.use("/api", expressReportCategoriesRouter)
app.use("/api", expressReportItemsRouter)
app.use("/api", authRouter)
app.use("/api", trustCardsRouter)
app.use("/api", bookingRouter)
app.use("/api", airCheckInRouter)
app.use("/api", faqsRouter)
app.use("/api", guideTouter)
app.use("/api", guideRouter)
app.use("/api", reviewRouter)
app.use("/api", reviewRouter)
app.use("/api", helpfulRouter)
app.use("/api", domesticBookingRouter)
app.use("/api", overseaBookingRouter)
app.use("/api", allReviewRouter)
app.use("/api", rescheduleRequestRouter)
app.use("/api", refundRequestRouter)
app.use("/api", tourBannerRouter)
app.use("/api", tourSectionRouter)
app.use("/api", domesticSectionRouter)
app.use("/api", localSectionRouter)
app.use("/api", tourDestinationRouter)
app.use("/api", tourdepartRouter)
app.use("/api", tourPackageRouter)
app.use("/api", tourBookingRouter)
app.use("/api", tourDomesticRouter)
app.use("/api", tourLocalRouter)
app.use("/api", tourDomesticPackageRouter)
app.use("/api", tourLocalPackageRouter)
app.use("/api", tourDomesticBookingRouter)
app.use("/api", tourLocalBookingRouter)
app.use("/api", newfeedRouter)
app.use("/api", internationalRouter)
app.use("/api", internationalPackageRouter)
app.use("/api", internationalBookingRouter)
app.use("/api", internationalBannerRouter)
app.use("/api", datTripDestinationRouter)
app.use("/api", dayTripPackageRouter)
app.use("/api", dayTripBookingRouter)
app.use("/api", dayTripBannerRouter)
app.use("/api", studyBannerRouter)
app.use("/api", studyDestinationRouter)
app.use("/api", studyBookingRouter)
app.use("/api", studyThemeRouter)
app.use("/api", studyThemeBookingRouter)
app.use("/api", studyFeatureRouter)
app.use("/api", internationalFeatureRouter)



app.use("/api", specialOffersAndDealsRouter)
app.use("/api", travelGroupOnBannerRouter)

app.use("/api", travelBannerImageRouter)
app.use("/api", travelTestimonialRouter)
app.use("/api", tourismTourPackageRouter)
app.use("/api", tourismTourBookingRouter)
app.use("/api", travelBannersUnityRouter)
app.use("/api", travelStyleRouter)
app.use('/api', travelLocalPopularDestinationRouter)
app.use('/api', localTourExploreAttractionRouter)
app.use('/api', localExploreAttractionsBookingRouter)
app.use('/api', localGroupToursRouter)
app.use('/api', travelLocalGroupToursBookingRouter)
app.use('/api', privateSeasonalHotDestinationsRouter)
app.use('/api', privateSeasonalHotDestinationsBookingRouter)
app.use('/api', travelDesignersRouter)
app.use('/api', insuranceCoverageOptionsRouter)
app.use('/api', insuranceCoverageFeaturesRouter)
app.use('/api', insuranceFAQsRouter)
app.use('/api', insurancePartnersRouter)
app.use('/api', visaUnityRouter)
app.use('/api', visaServicesRouter)
app.use('/api', visaPopularDestinationsRouter)
app.use('/api', privateStepsRouter)
app.use('/api', busAndBoatBannerRouter)
app.use('/api', busAndBoatUnityRouter)
app.use('/api', busAndBoatContactRouter)
app.use('/api', busLinesRouter)
app.use('/api', busRoutesRouter)
app.use('/api', busStepsRouter)
app.use('/api', busWhyCardsRouter)
app.use('/api', boatTrustBadgesRouter)
app.use('/api', boatTicketsRouter)
app.use('/api', insuranceFourStepsRouter)


app.use('/api', eventServiceRouter)
app.use('/api', eventBadgeRouter)
app.use('/api', eventSectionRouter)
app.use('/api', eventCTARouter)
app.use('/api', sportBadgeRouter)
app.use('/api', sportServiceRouter)
app.use('/api', sportSectionRouter)
app.use('/api', sportCTARouter)
app.use('/api', sportBadgeRouter)


// Car
app.use('/api', domesticCarRouter)
app.use('/api', domesticCarSectionRouter)
app.use('/api', domesticServiceSectionRouter)
app.use('/api', overseaCarPackageRouter)
app.use('/api', overseaServiceRouter)
app.use('/api', overseaContentRouter)
app.use('/api', overseaBadgeRouter)


app.get("/", (req, res) => {
    res.send("Welcome from Express. Nice to meet you");
});



// this route is not for frontend and just for auto deploy in name cheap
// plsease, don't  change or delete anything
// GitHub Webhook
app.use('/deploy', githubWebhookRouter);


const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is Running on ${PORT}`)
})
